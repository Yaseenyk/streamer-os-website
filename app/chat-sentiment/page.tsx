import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Cpu, Download, Gauge, Languages, Minus, Workflow, X } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import FeatureFaq from '@/components/FeatureFaq';
import JsonLd from '@/components/JsonLd';
import { ProductShot } from '@/components/ProductShot';
import { SHOTS } from '@/lib/shots';
import { breadcrumbJsonLd, type FaqEntry } from '@/lib/seo';
import { SITE_URL, siteConfig } from '@/config/site';

// Built 30 Nov 2026 after testing what ChatGPT recommends: for "AI tool to track
// chat sentiment on Twitch/YouTube" it named StreamerFriend, Chat Signal,
// EchoMate and ChatMood — tools with a page dedicated to the topic — and never
// streamerOS, whose sentiment feature lived inside the Live Cockpit page.
// This is that dedicated page. Competitor facts are from each vendor's own
// homepage, read 30 Nov 2026; re-check before changing them.

const { licencePrice } = siteConfig;

export const metadata: Metadata = {
  title: { absolute: 'Live Chat Sentiment for Twitch, YouTube & Kick — streamerOS' },
  description:
    'Real-time chat sentiment analysis for streamers on Twitch, YouTube and Kick — read on your own PC, in English and Hinglish, and wired to OBS so scenes switch when the mood spikes. $29 once.',
  alternates: { canonical: `${SITE_URL}/chat-sentiment` },
};

type V = 'yes' | 'no' | 'partial';
const COLS = ['streamerOS', 'StreamerFriend', 'Chat Signal', 'ChatMood', 'EchoMate'] as const;
const ROWS: { label: string; cells: [V, string][] }[] = [
  {
    label: 'Live chat sentiment',
    cells: [['yes', 'Continuous dial, −1 to +1'], ['yes', 'Sentiment meter'], ['yes', 'Six mood states'], ['partial', 'Every 30 s – 5 min by plan'], ['yes', 'Live']],
  },
  {
    label: 'Platforms',
    cells: [['yes', 'YouTube, Twitch, Kick'], ['partial', 'YouTube, Twitch'], ['partial', 'Twitch, YouTube'], ['partial', 'Twitch'], ['partial', 'Twitch']],
  },
  {
    label: 'Acts on the mood in OBS',
    cells: [['yes', 'Scene switch on a sentiment spike'], ['no', 'Dashboard only'], ['no', 'Dashboard only'], ['partial', 'Alerts and webhooks'], ['no', 'Tips only']],
  },
  {
    label: 'Where chat is analysed',
    cells: [['yes', 'On your PC (local AI)'], ['partial', 'Their servers'], ['yes', 'In your browser'], ['partial', 'Their servers'], ['partial', 'Cloud AI']],
  },
  {
    label: 'Account needed',
    cells: [['yes', 'No'], ['partial', 'Yes'], ['yes', 'No'], ['partial', 'Yes'], ['partial', 'Yes (Twitch login)']],
  },
  {
    label: 'Price',
    cells: [['yes', `$${licencePrice} once`], ['partial', 'Free tier, paid plans'], ['yes', 'Free'], ['partial', 'Free tier, paid plans'], ['partial', '$10 / month']],
  },
  {
    label: 'Also in the box',
    cells: [['yes', 'OBS control, overlays, clips, Super Chat revenue, sponsors'], ['partial', 'Questions, spam detection'], ['partial', 'Question clustering, topics'], ['partial', 'Recaps, CSV/PDF export'], ['partial', 'Summaries, engagement tips']],
  },
];

const ICON = { yes: Check, no: X, partial: Minus };
const TONE = { yes: 'text-cyan-400', no: 'text-zinc-600', partial: 'text-zinc-400' };

const POINTS = [
  {
    icon: Gauge,
    title: 'A live mood dial, not a report',
    body: 'Sentiment Horizon reads the last minute of chat and moves continuously from −1 to +1, labelled from negative to positive, with the trend since the last check.',
  },
  {
    icon: Workflow,
    title: 'Mood that drives OBS',
    body: 'Auto-Hype Director rules can trigger on a chat-sentiment spike — cut to the hype cam, change the scene — with no scripts and no plugin inside OBS.',
  },
  {
    icon: Cpu,
    title: 'Read on your own PC',
    body: 'A fast on-device scorer keeps the dial moving and a local AI model (Ollama) re-anchors it. Chat never goes to a cloud service and there is no per-message bill.',
  },
  {
    icon: Languages,
    title: 'Hinglish and Taglish, not just English',
    body: 'The scorer understands English, romanised Hindi and Filipino — negation like “acha nahi” included — so mixed-language chats read correctly.',
  },
];

const FAQ: FaqEntry[] = [
  {
    q: 'What is the best chat sentiment tool for streamers?',
    a: `It depends on what you want the reading for. If you only want to watch the mood on a dashboard, browser tools such as Chat Signal (free, local) or StreamerFriend (free tier) do that. If you want the mood to change your stream — switch OBS scenes on a spike, mark the moment for a clip — and you stream on YouTube, Twitch or Kick, streamerOS does that on your own PC for $${licencePrice} once.`,
  },
  {
    q: 'Does streamerOS analyse Twitch, YouTube and Kick chat?',
    a: 'Yes. It reads live chat from all three and scores sentiment for whichever you are streaming to.',
  },
  {
    q: 'Is my chat sent to the cloud for sentiment analysis?',
    a: 'No. Scoring runs on your PC: a fast on-device scorer plus a local AI model through Ollama. There is no account and no cloud backend.',
  },
  {
    q: 'Can chat sentiment switch OBS scenes automatically?',
    a: 'Yes. In the Auto-Hype Director, set a trigger on chat sentiment (or chat speed), add logic, and choose an action such as switching to a scene. It runs over OBS WebSocket v5 with no plugin.',
  },
  {
    q: 'Does it understand Hinglish or mixed-language chat?',
    a: 'Yes. The on-device scorer has English, Hinglish (romanised Hindi) and Taglish (Filipino) word lists, handles negation and repeated letters, and reads emoji. Sarcasm and non-Latin scripts are not reliably understood.',
  },
  {
    q: 'How much does it cost?',
    a: `Free for 7 days with every feature, no card. Then $${licencePrice} once — not a subscription. An optional Care Plan ($100/year) adds new versions and priority support.`,
  },
];

export default function ChatSentimentPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Chat sentiment', path: '/chat-sentiment' }])} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-140px] h-[420px] w-[900px] max-w-[200vw] -translate-x-1/2 rounded-full bg-purple-500/15 blur-[140px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">Live chat sentiment · Twitch · YouTube · Kick</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Know the mood of your chat — and let it run your stream.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-zinc-400">
              Other tools show you a sentiment chart. streamerOS reads the room on your own PC and acts
              on it: when the mood spikes, OBS cuts to your hype scene. YouTube, Twitch and Kick, in
              English and Hinglish, for ${licencePrice} once.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/download" className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#05070A] transition hover:bg-cyan-300">
                <Download className="h-4 w-4" aria-hidden />
                Download free trial
              </Link>
              <a href="#compare" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-white/30 hover:bg-white/5">
                Compare sentiment tools
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_40%_40%,rgba(168,85,247,0.25),transparent_60%),radial-gradient(ellipse_at_70%_80%,rgba(34,211,238,0.2),transparent_60%)] blur-3xl" />
            <ProductShot
              shot={SHOTS.sentiment}
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              callouts={[
                { x: 68, y: 45, label: 'Mood score, live', side: 'right' },
                { x: 85, y: 88, label: 'Re-checked by local AI', side: 'left' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* What it does */}
      <section className="border-b border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Sentiment that does something.</h2>
            <p className="mt-3 text-zinc-400">A mood reading is only useful if it changes what happens on stream.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {POINTS.map(({ icon: Icon, title, body }) => (
              <Reveal key={title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <Icon className="h-5 w-5 text-cyan-400" aria-hidden />
                  <h3 className="mt-4 font-semibold text-zinc-100">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <ProductShot
                shot={SHOTS.autoDirector}
                sizes="(max-width: 1024px) 100vw, 560px"
                callouts={[{ x: 65, y: 27, label: 'Trigger: chat speed or sentiment', side: 'right' }, { x: 65, y: 83, label: 'Action: switch scene', side: 'right' }]}
              />
            </Reveal>
            <Reveal>
              <ProductShot
                shot={SHOTS.dashboard}
                sizes="(max-width: 1024px) 100vw, 560px"
                callouts={[{ x: 72.5, y: 31, label: 'Mood next to your chat', side: 'left' }]}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="scroll-mt-24 border-b border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Chat sentiment tools for streamers, compared.</h2>
            <p className="mt-3 text-zinc-400">
              From each tool&apos;s own website, checked 30 November 2026. If a dashboard is all you
              need, a free browser tool is a fine choice — we say so below.
            </p>
          </Reveal>
          <Reveal>
            {/* phones: the table is wider than the screen; visitors tapped it trying to see the other columns (Pulse, Dec 2026) */}
            <p className="mt-8 text-center text-sm text-zinc-400 md:hidden">Swipe the table sideways to see the other tools →</p>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10 md:mt-10">
              <table className="w-full min-w-[880px] border-collapse text-sm">
                <thead>
                  <tr className="bg-white/[0.02]">
                    <th className="px-4 py-3 text-left font-medium text-zinc-500" />
                    {COLS.map((c, i) => (
                      <th key={c} className={`px-4 py-3 text-left font-semibold ${i === 0 ? 'bg-cyan-400/[0.07] text-cyan-300' : 'text-zinc-300'}`}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.label} className="border-t border-white/5">
                      <th scope="row" className="px-4 py-3.5 text-left font-medium text-zinc-300">{r.label}</th>
                      {r.cells.map(([v, note], i) => {
                        const Icon = ICON[v];
                        return (
                          <td key={COLS[i]} className={`px-4 py-3.5 align-top ${i === 0 ? 'bg-cyan-400/[0.04] text-zinc-100' : 'text-zinc-400'}`}>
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
          </Reveal>
          <Reveal>
            <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.04] p-6">
                <h3 className="font-semibold text-zinc-100">Pick streamerOS if…</h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  <li>• you want the mood to switch scenes and mark clips, not just to watch a chart</li>
                  <li>• you stream on Kick, or on more than one platform</li>
                  <li>• you want chat analysed on your PC, with no account and no monthly bill</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className="font-semibold text-zinc-100">Pick a dashboard tool if…</h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                  <li>• you stream from macOS or Linux (streamerOS is Windows-only)</li>
                  <li>• you only want a free mood readout in a browser tab</li>
                  <li>• you need hosted recaps to share with a brand or team</li>
                </ul>
              </div>
            </div>
          </Reveal>
          <p className="mt-8 text-center text-sm text-zinc-500">
            Head-to-head:{' '}
            <Link href="/vs/streamerfriend" className="text-cyan-400 underline underline-offset-2">streamerOS vs StreamerFriend</Link>
            {' · '}
            <Link href="/blog/best-chat-sentiment-tools-for-streamers" className="text-cyan-400 underline underline-offset-2">best chat sentiment tools (guide)</Link>
          </p>
        </div>
      </section>

      <FeatureFaq items={FAQ} />

      <section className="relative overflow-hidden border-t border-white/5">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[700px] max-w-[200vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[130px]" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Read the room on your next stream.</h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">7 days free with every feature, no card. Then ${licencePrice} once.</p>
          <Link href="/download" className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-[#05070A] transition hover:bg-cyan-300">
            <Download className="h-4 w-4" aria-hidden />
            Download free trial
          </Link>
        </div>
      </section>
    </main>
  );
}
