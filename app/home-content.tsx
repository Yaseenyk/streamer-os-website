import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Cpu,
  Download,
  Layers,
  Play,
  Receipt,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { ProductShot, type Shot } from '@/components/ProductShot';
import Pricing from '@/components/Pricing';
import FeatureFaq from '@/components/FeatureFaq';
import HowItWorksFlow from '@/components/HowItWorksFlow';
import { Reveal } from '@/components/Reveal';
import { SHOTS } from '@/lib/shots';
import { FEATURE_COUNT } from '@/lib/features';
import type { FaqEntry } from '@/lib/seo';
import { getAllPostMeta } from '@/lib/posts';

// Server component. Rebuilt 29 Nov 2026 as the sales page for v1.0.
//
// The order follows what buyers actually said and searched for (treg research,
// 29 Nov 2026): the loudest Reddit threads were small streamers tired of paying
// for several tools and surprise monthly charges, then streaming software
// lagging their PC. The feature blocks map to searches with real volume and low
// difficulty — stream overlays / starting-soon screens, stream deck
// alternative, OBS auto scene switching, sponsorships. Every claim here must
// stay true of the shipped app; prices come from siteConfig.

const { licencePrice, carePlanPrice, release } = siteConfig;

const BTN =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A]';
const BTN_PRIMARY = `${BTN} bg-cyan-400 text-[#05070A] hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)]`;
const BTN_GHOST = `${BTN} border border-white/15 text-zinc-100 hover:border-white/30 hover:bg-white/5`;

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-120px] h-[420px] w-[900px] max-w-[200vw] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden />
            v{release.version} out now · Windows 10 &amp; 11
          </p>
          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            One app instead of five streaming subscriptions.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg leading-relaxed text-zinc-400">
            streamerOS runs next to OBS and handles the busywork: it merges YouTube, Twitch and
            Kick chat into one feed, switches scenes when chat explodes, puts overlays and Starting
            Soon screens on stream, tracks Super Chats and finds your clips — on your own PC, at
            about 1.8% CPU.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/download" className={BTN_PRIMARY}>
              <Download className="h-4 w-4" aria-hidden />
              Download free trial
            </Link>
            <Link href="/pricing" className={BTN_GHOST}>
              ${licencePrice} once — see pricing
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-zinc-500">
            {['7 days, every feature', 'No card, no account', 'YouTube + Twitch + Kick in one chat', 'Works with OBS 28+'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-cyan-400" strokeWidth={2.5} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl">
          <ProductShot shot={SHOTS.dashboard} priority caption={false} sizes="(max-width: 1024px) 100vw, 1024px" />
          {siteConfig.demoUrl && (
            <p className="mt-4 text-center text-sm text-zinc-500">
              <a href={siteConfig.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300">
                <Play className="h-3.5 w-3.5" aria-hidden />
                Click around the real UI in your browser
              </a>{' '}
              — sample data, nothing to install.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

const PAINS = [
  {
    icon: Receipt,
    title: 'The tool bills add up',
    body: 'An overlay subscription, a bot, a clip tool, a deck. At $5 a month, one tool is $60 a year — every year. Most streamers pay for several.',
  },
  {
    icon: Cpu,
    title: 'Your stream lags when it runs',
    body: 'Heavy all-in-one streaming suites eat the CPU your game needs. Dropped frames are the price of having widgets.',
  },
  {
    icon: Layers,
    title: 'You still do it all by hand',
    body: 'Switching scenes, reading every chat line, noting the moment to clip, chasing sponsor emails — while you are trying to play.',
  },
];

function Problem() {
  return (
    <section className="border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">Sound familiar?</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Streaming tools cost too much, run too heavy, and still leave you doing the work.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PAINS.map(({ icon: Icon, title, body }) => (
            <Reveal key={title}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <Icon className="h-5 w-5 text-purple-300" aria-hidden />
                <h3 className="mt-4 font-semibold text-zinc-100">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mx-auto mt-10 max-w-2xl text-center text-zinc-300">
            streamerOS puts that stack in one Windows app, runs it locally, and costs{' '}
            <strong className="text-white">${licencePrice}, once</strong>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="relative overflow-hidden border-t border-white/5">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[900px] max-w-[200vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(34,211,238,0.10),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Chat in. Decisions on your PC. OBS acts.</h2>
          <p className="mt-3 text-zinc-400">No cloud in the middle — the whole loop runs on the machine you stream from.</p>
        </Reveal>
        <Reveal className="mt-12">
          <HowItWorksFlow />
        </Reveal>
      </div>
    </section>
  );
}

interface Block {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  shot: Shot;
  href: string;
  link: string;
}

const BLOCKS: Block[] = [
  {
    eyebrow: 'Auto scene switching',
    title: 'OBS switches scenes for you when chat goes off.',
    body: 'Draw a rule once — trigger, logic, action — and the Auto-Hype Director cuts to your hype cam when chat speed spikes or a Super Chat lands. No scripts, no plugins to babysit.',
    points: ['Triggers on chat speed and Super Chats', 'Native OBS WebSocket v5 — no plugin to install', 'Turn any rule off mid-stream'],
    shot: SHOTS.autoDirector,
    href: '/features/auto-hype',
    link: 'How auto switching works',
  },
  {
    eyebrow: 'Overlays & screens',
    title: 'Starting Soon screens, lower thirds and goal bars, ready for OBS.',
    body: 'Aura Studio is a board of ready-made scenes and overlays. Pick one, change the text and colours, and send it to OBS as a browser source. Effects can react to the mood of your chat.',
    points: ['Starting Soon, BRB and end screens', 'Name lower thirds, subscriber goal, like & subscribe', 'Looks from Neon Cyber to Soft Minimal'],
    shot: SHOTS.aura,
    href: '/obs-overlays',
    link: 'See the overlays',
  },
  {
    eyebrow: 'Stream deck, in software',
    title: 'A stream deck without buying the hardware.',
    body: 'Every OBS scene becomes a big button. Click to cut live, rename in place, and see which scene is on air — in the same window as your chat.',
    points: ['Your OBS scenes as a deck, synced live', 'The live scene clearly marked', 'Works on the PC you already have'],
    shot: SHOTS.obsBridge,
    href: '/stream-deck-alternative',
    link: 'Compare with a hardware deck',
  },
  {
    eyebrow: 'Clips & sponsors',
    title: 'Find the clip-worthy moments. Close the sponsor deals.',
    body: 'Recordings are ranked by what chat actually did, so the best minute is at the top. A sponsor pipeline and a media kit built from your real numbers turn that into a pitch.',
    points: ['Clips ranked by hype score', 'Sponsor pipeline from prospect to won', 'Media kit from your own stats'],
    shot: SHOTS.sponsorCrm,
    href: '/features/sponsor-crm',
    link: 'How the sponsor tools work',
  },
];

function Features() {
  return (
    <section id="features" className="scroll-mt-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl space-y-24 px-6 py-20 sm:py-28">
        {BLOCKS.map((b, i) => (
          <div key={b.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">{b.eyebrow}</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{b.title}</h2>
              <p className="mt-4 leading-relaxed text-zinc-400">{b.body}</p>
              <ul className="mt-5 space-y-2.5">
                {b.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" strokeWidth={2.5} aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link href={b.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                {b.link}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
            <Reveal className={`relative ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              {/* Colour field behind each capture so it sits in light, not on flat black. */}
              <div
                aria-hidden
                className={`pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] blur-3xl ${
                  i % 2 === 0
                    ? 'bg-[radial-gradient(ellipse_at_30%_30%,rgba(34,211,238,0.22),transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(168,85,247,0.18),transparent_60%)]'
                    : 'bg-[radial-gradient(ellipse_at_70%_30%,rgba(168,85,247,0.22),transparent_60%),radial-gradient(ellipse_at_20%_80%,rgba(34,211,238,0.18),transparent_60%)]'
                }`}
              />
              <ProductShot shot={b.shot} sizes="(max-width: 1024px) 100vw, 560px" />
            </Reveal>
          </div>
        ))}

        <Reveal className="text-center">
          <Link href="/features" className={BTN_GHOST}>
            All {FEATURE_COUNT} features — AI Sidekick, Brand Guard, Chat Archive and more
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const PROOF = [
  { icon: Cpu, stat: '~1.8%', label: 'CPU in the developer’s benchmark, next to a running game' },
  { icon: ShieldCheck, stat: '0', label: 'accounts, cloud servers or telemetry — chat and audio stay on your PC' },
  { icon: Workflow, stat: '3-in-1', label: 'YouTube, Twitch and Kick chat, merged into one feed while you multistream' },
  { icon: Sparkles, stat: 'Local', label: 'AI through Ollama on your own GPU — optional, never a cloud bill' },
];

function Proof() {
  return (
    <section className="border-t border-white/5 bg-white/[0.015]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map(({ icon: Icon, stat, label }) => (
            <Reveal key={label}>
              <div className="h-full rounded-2xl border border-white/10 p-6">
                <Icon className="h-5 w-5 text-cyan-400" aria-hidden />
                <p className="mt-4 text-3xl font-semibold tracking-tight text-white">{stat}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const ROWS: { label: string; us: string; subs: string }[] = [
  { label: 'What you pay', us: `$${licencePrice} once`, subs: 'Every month, for as long as you stream' },
  { label: 'Over three years', us: `$${licencePrice}`, subs: '$180 for a single $5/month tool' },
  { label: 'Stops working if you stop paying', us: 'No', subs: 'Yes' },
  { label: 'Needs an account', us: 'No', subs: 'Yes' },
  { label: 'Runs with the internet down', us: 'Yes', subs: 'Rarely' },
  { label: 'Your chat leaves your PC', us: 'Never', subs: 'Usually' },
];

function Compare() {
  return (
    <section className="border-t border-white/5">
      <div className="mx-auto max-w-4xl px-6 py-20 sm:py-24">
        <Reveal className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Buy it once. Keep it.</h2>
          <p className="mx-auto mt-3 max-w-xl text-zinc-400">
            Looking for a Streamlabs alternative without the monthly bill? Here is the difference in
            one table.{' '}
            <Link href="/vs/streamlabs" className="text-cyan-400 underline underline-offset-2">
              Full comparison
            </Link>
            .
          </p>
        </Reveal>
        <Reveal>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border-b border-white/15 px-4 py-3" />
                  <th className="border-b border-cyan-400/40 bg-cyan-400/[0.06] px-4 py-3 text-left font-semibold text-cyan-300">streamerOS</th>
                  <th className="border-b border-white/15 px-4 py-3 text-left font-semibold text-zinc-300">Subscription tools</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="border-b border-white/5 px-4 py-3.5 text-left font-medium text-zinc-300">{r.label}</th>
                    <td className="border-b border-white/5 bg-cyan-400/[0.03] px-4 py-3.5 text-zinc-100">{r.us}</td>
                    <td className="border-b border-white/5 px-4 py-3.5 text-zinc-400">{r.subs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const NOTES = [
  { ok: true, text: 'The trial is the full app, not a demo. Decide on a real stream.' },
  { ok: true, text: 'No card to start, so nothing can charge you when the trial ends.' },
  { ok: false, text: 'Windows 10 and 11 only — no macOS or Linux.' },
  { ok: false, text: 'It works alongside OBS Studio; it does not replace it.' },
  { ok: false, text: 'The installer is not code-signed yet, so SmartScreen warns. The SHA-256 is published on the download page.' },
];

function HonestNotes() {
  return (
    <section className="border-t border-white/5">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight">Straight answers before you install.</h2>
          <ul className="mt-6 space-y-3">
            {NOTES.map((n) => (
              <li key={n.text} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                {n.ok ? (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" strokeWidth={2.5} aria-hidden />
                ) : (
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" strokeWidth={2.5} aria-hidden />
                )}
                {n.text}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-zinc-500">
            Built by one developer,{' '}
            <Link href="/about" className="text-zinc-300 underline underline-offset-2">
              Yaseen Khatib
            </Link>
            . How to check what the app does:{' '}
            <Link href="/trust" className="text-zinc-300 underline underline-offset-2">
              trust &amp; verification
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const FAQ: FaqEntry[] = [
  {
    q: 'How much does streamerOS cost?',
    a: `It is free for 7 days with every feature, no card and no account. To keep it, a licence is $${licencePrice}, paid once — it never expires. The optional Care Plan is $${carePlanPrice} a year for new versions, priority support and feature requests; it does not renew unless you ask.`,
  },
  {
    q: 'Is it a Streamlabs or OBS replacement?',
    a: 'It is a companion to OBS Studio, not a replacement: OBS still does the encoding and streaming. streamerOS replaces the extra tools around it — overlays, scene automation, a software stream deck, Super Chat tracking, clip finding and sponsor tracking — with one app you pay for once.',
  },
  {
    q: 'Will it slow down my stream?',
    a: 'It is built to stay light: about 1.8% CPU in the developer’s own benchmark next to a running game. The optional local AI uses your GPU through Ollama; without a GPU, everything except the AI features still works.',
  },
  {
    q: 'Which platforms does it support?',
    a: 'It reads chat from YouTube, Twitch and Kick — one, two or all three at once, merged into a single feed with a platform icon on every line — and controls OBS Studio 28 or later over WebSocket v5. It runs on Windows 10 and 11.',
  },
  {
    q: 'How do I buy a licence?',
    a: 'Click “Enter key” on the app’s trial banner to see your Installation ID, then send it through the order form on the Buy page or by email. You get payment details back and, once paid, a key made for your PC. It is verified offline — no account.',
  },
  {
    q: 'What happens when the trial ends?',
    a: 'Nothing is deleted and nothing is charged. The live features lock until you enter a key; your dashboard, Clip Library, Chat Archive and last stream’s report stay open, and the AI Sidekick keeps answering 10 messages a day.',
  },
];

async function Guides() {
  const posts = (await getAllPostMeta()).filter((p) => !p.seeAlso).slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <section className="border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">Free guides</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Stream better, whatever you use.</h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
            All guides
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <Reveal key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-cyan-400/40">
                <h3 className="font-semibold text-zinc-100">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">{p.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-white/5">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[700px] max-w-[200vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
        <Reveal>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Try it on your next stream.</h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Seven days, every feature, no card. If it earns its place, it is ${licencePrice} — once.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/download" className={BTN_PRIMARY}>
              <Download className="h-4 w-4" aria-hidden />
              Download free trial
            </Link>
            <Link href="/buy" className={BTN_GHOST}>
              Buy a licence
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default async function HomeContent() {
  return (
    <main>
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <Proof />
      <Compare />
      <Pricing />
      <HonestNotes />
      <FeatureFaq items={FAQ} />
      <Guides />
      <FinalCta />
    </main>
  );
}
