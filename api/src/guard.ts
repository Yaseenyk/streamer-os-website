import { DurableObject } from 'cloudflare:workers';

/**
 * ChatGuard — the chatbot's abuse and spend ledger, one SQLite-backed Durable
 * Object instance for the whole worker (traffic is a marketing-site widget, far
 * below what one instance serves). A single instance gives strongly consistent
 * counters, which KV cannot: a burst of parallel requests from one IP must not
 * each see "under the limit".
 *
 * Holds, per day (UTC):
 *   - per-IP message counts, limit strikes and temporary bans, keyed by an
 *     HMAC of the IP (the raw address is never stored);
 *   - the global request count and token spend, checked against a budget so a
 *     flood cannot run up the model bill.
 * Entries older than two days are deleted by a daily alarm.
 */

export interface GuardLimits {
  perIpDaily: number;
  strikesToBan: number;
  banHours: number;
  globalDailyRequests: number;
  globalDailyTokens: number;
}

interface IpRecord {
  day: string;
  count: number;
  strikes: number;
  bannedUntil: number;
  country?: string;
}

interface GlobalRecord {
  day: string;
  requests: number;
  tokens: number;
  blocked: number;
}

export type GuardVerdict =
  | { ok: true; remainingToday: number }
  | { ok: false; reason: 'banned' | 'ip_daily' | 'global_requests' | 'global_tokens'; retryAfterSec: number };

const dayOf = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const secondsToMidnightUtc = (ms: number) => {
  const d = new Date(ms);
  return Math.max(60, Math.ceil((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) - ms) / 1000));
};

export class ChatGuard extends DurableObject {
  private async ip(key: string, day: string): Promise<IpRecord> {
    const r = await this.ctx.storage.get<IpRecord>(`ip:${key}`);
    if (!r) return { day, count: 0, strikes: 0, bannedUntil: 0 };
    // A ban outlives the day it was issued in; counts and strikes do not.
    return r.day === day ? r : { day, count: 0, strikes: 0, bannedUntil: r.bannedUntil };
  }

  private async global(day: string): Promise<GlobalRecord> {
    return (await this.ctx.storage.get<GlobalRecord>(`g:${day}`)) ?? { day, requests: 0, tokens: 0, blocked: 0 };
  }

  private async ensureAlarm(now: number) {
    if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(now + secondsToMidnightUtc(now) * 1000 + 60_000);
    }
  }

  /** Admit or refuse one chat request. Counts it when admitted. */
  async admit(ipKey: string, country: string, limits: GuardLimits): Promise<GuardVerdict> {
    const now = Date.now();
    const day = dayOf(now);
    await this.ensureAlarm(now);
    const rec = await this.ip(ipKey, day);
    const g = await this.global(day);

    const refuse = async (reason: Exclude<GuardVerdict, { ok: true }>['reason'], retryAfterSec: number, strike: boolean) => {
      if (strike) {
        rec.strikes += 1;
        if (rec.strikes >= limits.strikesToBan) rec.bannedUntil = now + limits.banHours * 3_600_000;
      }
      g.blocked += 1;
      await this.ctx.storage.put({ [`ip:${ipKey}`]: rec, [`g:${day}`]: g });
      return { ok: false as const, reason, retryAfterSec };
    };

    if (rec.bannedUntil > now) return refuse('banned', Math.ceil((rec.bannedUntil - now) / 1000), false);
    if (g.tokens >= limits.globalDailyTokens) return refuse('global_tokens', secondsToMidnightUtc(now), false);
    if (g.requests >= limits.globalDailyRequests) return refuse('global_requests', secondsToMidnightUtc(now), false);
    if (rec.count >= limits.perIpDaily) return refuse('ip_daily', secondsToMidnightUtc(now), true);

    rec.count += 1;
    rec.country = country;
    g.requests += 1;
    await this.ctx.storage.put({ [`ip:${ipKey}`]: rec, [`g:${day}`]: g });
    return { ok: true, remainingToday: limits.perIpDaily - rec.count };
  }

  /** A strike from outside the ledger (edge burst limit, malformed or oversized input). */
  async strike(ipKey: string, limits: GuardLimits): Promise<void> {
    const now = Date.now();
    const day = dayOf(now);
    const rec = await this.ip(ipKey, day);
    const g = await this.global(day);
    rec.strikes += 1;
    if (rec.strikes >= limits.strikesToBan) rec.bannedUntil = now + limits.banHours * 3_600_000;
    g.blocked += 1;
    await this.ctx.storage.put({ [`ip:${ipKey}`]: rec, [`g:${day}`]: g });
  }

  /** Record what a finished answer actually cost. */
  async spend(tokens: number): Promise<void> {
    const day = dayOf(Date.now());
    const g = await this.global(day);
    g.tokens += Math.max(0, Math.round(tokens));
    await this.ctx.storage.put(`g:${day}`, g);
  }

  async isBanned(ipKey: string): Promise<boolean> {
    const r = await this.ctx.storage.get<IpRecord>(`ip:${ipKey}`);
    return Boolean(r && r.bannedUntil > Date.now());
  }

  /** Today's totals and the busiest hashed IPs, for the admin endpoint. */
  async stats() {
    const now = Date.now();
    const day = dayOf(now);
    const g = await this.global(day);
    const ips = await this.ctx.storage.list<IpRecord>({ prefix: 'ip:' });
    const today = [...ips.entries()]
      .map(([k, v]) => ({ ip: k.slice(3, 15), ...v }))
      .filter((r) => r.day === day || r.bannedUntil > now);
    return {
      day,
      requests: g.requests,
      tokens: g.tokens,
      blocked: g.blocked,
      uniqueIps: today.filter((r) => r.day === day).length,
      banned: today.filter((r) => r.bannedUntil > now).map((r) => ({ ip: r.ip, until: new Date(r.bannedUntil).toISOString(), country: r.country })),
      top: today.sort((a, b) => b.count - a.count).slice(0, 10).map((r) => ({ ip: r.ip, count: r.count, strikes: r.strikes, country: r.country })),
    };
  }

  /** Lift a ban by hashed-IP prefix (as shown in stats). */
  async unban(prefix: string): Promise<number> {
    const ips = await this.ctx.storage.list<IpRecord>({ prefix: `ip:${prefix}` });
    let n = 0;
    for (const [k, v] of ips) {
      v.bannedUntil = 0;
      v.strikes = 0;
      await this.ctx.storage.put(k, v);
      n += 1;
    }
    return n;
  }

  /** Daily cleanup: drop IP and global entries older than yesterday. */
  async alarm() {
    const now = Date.now();
    const keep = new Set([dayOf(now), dayOf(now - 86_400_000)]);
    const all = await this.ctx.storage.list<IpRecord | GlobalRecord>();
    const stale: string[] = [];
    for (const [k, v] of all) {
      const banned = 'bannedUntil' in v && v.bannedUntil > now;
      if (!keep.has(v.day) && !banned) stale.push(k);
    }
    for (let i = 0; i < stale.length; i += 128) await this.ctx.storage.delete(stale.slice(i, i + 128));
    await this.ctx.storage.setAlarm(now + secondsToMidnightUtc(now) * 1000 + 60_000);
  }
}
