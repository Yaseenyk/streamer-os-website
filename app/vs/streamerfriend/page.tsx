import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Download, Minus, X } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import FeatureFaq from '@/components/FeatureFaq';
import JsonLd from '@/components/JsonLd';
import { ProductShot } from '@/components/ProductShot';
import { SHOTS } from '@/lib/shots';
import { breadcrumbJsonLd, type FaqEntry } from '@/lib/seo';
import { SITE_URL, siteConfig } from '@/config/site';

// StreamerFriend facts are from streamerfriend.com, read 30 Nov 2026: a web
// dashboard for YouTube and Twitch with top questions, a sentiment meter
// (positive/neutral/negative/toxic), spam detection, keywords, top chatters
// and highlights; "Free to start · No credit card". Its paid price is not on
// the homepage, so this page does not state one. Re-check before editing.

const { licencePrice } = siteConfig;

export const metadata: Metadata = {
  title: { absolute: 'streamerOS vs StreamerFriend — Chat Sentiment That Acts' },
  description: `StreamerFriend is a web dashboard for chat questions and mood. streamerOS reads chat sentiment on your PC and switches OBS scenes on it — Twitch, YouTube and Kick, $${licencePrice} once. An honest comparison.`,
  alternates: { canonical: `${SITE_URL}/vs/streamerfriend` },
};

type V = 'yes' | 'no' | 'partial';
const ROWS: { label: string; us: [V, string]; them: [V, string] }[] = [
  { label: 'Live chat sentiment', us: ['yes', 'Continuous −1 to +1 dial, re-checked by local AI'], them: ['yes', 'Positive / neutral / negative / toxic meter'] },
  { label: 'Top viewer questions', us: ['partial', 'Open questions in the Engagement Enhancer'], them: ['yes', 'Ranked top questions, tap to mark done'] },
  { label: 'Spam-wave detection', us: ['no', 'Not a dedicated feature'], them: ['yes', 'Shows who started a spam wave'] },
  { label: 'Switches OBS scenes on the mood', us: ['yes', 'Auto-Hype Director, sentiment or chat-speed triggers'], them: ['no', 'Dashboard only'] },
  { label: 'Kick chat', us: ['yes', 'YouTube, Twitch and Kick'], them: ['no', 'YouTube and Twitch'] },
  { label: 'Where chat is analysed', us: ['yes', 'On your PC'], them: ['partial', 'In their web service'] },
  { label: 'Super Chat revenue, clips, overlays, sponsors', us: ['yes', 'Included'], them: ['no', 'Not offered'] },
  { label: 'Runs on', us: ['partial', 'Windows 10 / 11 app'], them: ['yes', 'Any browser'] },
  { label: 'Price', us: ['yes', `$${licencePrice} once, 7-day free trial`], them: ['yes', 'Free to start; paid plans'] },
];
const ICON = { yes: Check, no: X, partial: Minus };
const TONE = { yes: 'text-cyan-400', no: 'text-zinc-600', partial: 'text-zinc-400' };

const FAQ: FaqEntry[] = [
  {
    q: 'Is streamerOS a StreamerFriend alternative?',
    a: 'For chat mood, yes — and it goes further by acting on it: a sentiment spike can switch your OBS scene. StreamerFriend is stronger at ranking viewer questions and catching spam waves, and it runs in any browser. streamerOS is a Windows app that also handles OBS control, overlays, clips and Super Chat revenue.',
  },
  {
    q: 'Which is cheaper?',
    a: `StreamerFriend is free to start, with paid plans. streamerOS is free for 7 days, then $${licencePrice} once with no subscription. If you would otherwise pay monthly for several stream tools, the one-time licence usually costs less within a few months.`,
  },
  {
    q: 'Does either work with Kick?',
    a: 'streamerOS reads Kick chat as well as YouTube and Twitch. StreamerFriend lists YouTube and Twitch.',
  },
  {
    q: 'Can I use both?',
    a: 'Yes. They do not conflict: StreamerFriend runs in a browser tab, streamerOS runs next to OBS.',
  },
];

export default function VsStreamerFriendPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Compare', path: '/vs' }, { name: 'vs StreamerFriend', path: '/vs/streamerfriend' }])} />
      <section className="relative overflow-hidden border-b border-white/5">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[720px] max-w-[200vw] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">Comparison</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">streamerOS vs StreamerFriend</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-zinc-400">
            Both read the mood of your chat. StreamerFriend shows it on a web dashboard. streamerOS
            reads it on your PC and lets it switch your OBS scenes — on Twitch, YouTube and Kick.
          </p>
        </div>
      </section>

      <section className="border-b border-white/5">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[600px] border-collapse text-sm">
                <thead>
                  <tr className="bg-white/[0.02]">
                    <th className="px-4 py-3" />
                    <th className="bg-cyan-400/[0.07] px-4 py-3 text-left font-semibold text-cyan-300">streamerOS</th>
                    <th className="px-4 py-3 text-left font-semibold text-zinc-300">StreamerFriend</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.label} className="border-t border-white/5">
                      <th scope="row" className="px-4 py-3.5 text-left font-medium text-zinc-300">{r.label}</th>
                      {[r.us, r.them].map(([v, note], i) => {
                        const Icon = ICON[v];
                        return (
                          <td key={i} className={`px-4 py-3.5 align-top ${i === 0 ? 'bg-cyan-400/[0.04] text-zinc-100' : 'text-zinc-400'}`}>
                            <span className="flex items-start gap-2">
                              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${TONE[v]}`} strokeWidth={2.5} aria-hidden />
                              {note}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-center text-xs text-zinc-500">StreamerFriend details from streamerfriend.com, checked 30 November 2026.</p>
          </Reveal>

          <Reveal className="mt-14">
            <ProductShot
              shot={SHOTS.dashboard}
              sizes="(max-width: 1024px) 100vw, 900px"
              callouts={[{ x: 72.5, y: 31, label: 'Chat mood, read on your PC', side: 'left' }, { x: 70, y: 90, label: 'Scenes it can switch', side: 'left' }]}
            />
          </Reveal>

          <Reveal>
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.04] p-6">
                <h2 className="font-semibold text-zinc-100">streamerOS is the better fit if…</h2>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  <li>• you want chat mood to drive OBS, not just a chart</li>
                  <li>• you stream on Kick</li>
                  <li>• you want one tool for overlays, clips, Super Chats and sponsors, paid once</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h2 className="font-semibold text-zinc-100">StreamerFriend is the better fit if…</h2>
                <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                  <li>• answering viewer questions is the main job</li>
                  <li>• spam waves are a real problem in your chat</li>
                  <li>• you are on macOS or want nothing to install</li>
                </ul>
              </div>
            </div>
          </Reveal>
          <p className="mt-8 text-center text-sm text-zinc-500">
            More tools compared on{' '}
            <Link href="/chat-sentiment#compare" className="text-cyan-400 underline underline-offset-2">chat sentiment for streamers</Link>.
          </p>
        </div>
      </section>

      <FeatureFaq items={FAQ} />

      <section className="border-t border-white/5">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">Try it next to your current setup.</h2>
          <p className="mx-auto mt-3 max-w-xl text-zinc-400">7 days free, every feature, no card. Then ${licencePrice} once.</p>
          <Link href="/download" className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#05070A] transition hover:bg-cyan-300">
            <Download className="h-4 w-4" aria-hidden />
            Download free trial
          </Link>
        </div>
      </section>
    </main>
  );
}
