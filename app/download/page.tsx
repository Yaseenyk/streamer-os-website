import type { Metadata } from 'next';
import Link from 'next/link';
import { Download, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { LaunchBadge } from '@/components/PreRegisterModal';
import { ScreenshotStrip } from '@/components/ScreenshotStrip';
import { SHOTS } from '@/lib/shots';
import { siteConfig } from '@/config/site';

const { release } = siteConfig;

export const metadata: Metadata = {
  title: { absolute: 'Download streamerOS — OBS Scene Switcher & Chat Overlays (Free Trial)' },
  description: `Download streamerOS ${release.version} for Windows: auto OBS scene switching, chat overlays for YouTube, Twitch and Kick, and a local AI sidekick. Free for 7 days, then $${siteConfig.licencePrice} once — a Streamlabs alternative with no subscription.`,
  alternates: { canonical: 'https://streamerosai.com/download' },
};

// The "recommended" profile is streamerOS's documented target hardware.
// Split so the low-CPU claim and the hardware list stop contradicting each
// other: the app itself needs Windows and OBS; the GPU is for the optional AI.
const REQUIREMENTS = [
  { label: 'Required', value: 'Windows 10 or 11 (64-bit) and OBS Studio 28 or later' },
  { label: 'Recommended', value: '16 GB RAM and an 8-core CPU, for headroom next to your game' },
  { label: 'Only for local AI', value: 'An RTX 3060-class GPU and Ollama' },
];

const STEPS = [
  {
    title: 'Download the installer',
    body: `One file, about ${release.sizeMb} MB. It installs for your user account — no administrator prompt.`,
  },
  {
    title: 'Get past SmartScreen',
    body: 'The installer is not code-signed yet, so Windows may say it “protected your PC”. Click “More info”, then “Run anyway”. Check the SHA-256 below first if you want to be sure the file is ours.',
  },
  {
    title: 'Launch and connect',
    body: 'Open streamerOS, then connect OBS and your chat — YouTube, Twitch, Kick, or all three at once for one merged feed. Your 7-day trial starts on first launch, with every feature unlocked.',
  },
  {
    title: 'Keep it',
    body: `Click “Enter key” on the trial banner to see your Installation ID, then buy a licence for $${siteConfig.licencePrice} once. Your key is made for your PC and checked offline.`,
  },
];

const BTN =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A]';

const A = 'text-cyan-400 underline underline-offset-2';

export default function DownloadPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] opacity-50" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">
              Version {release.version} · Windows 10 &amp; 11
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Download streamerOS. Free for 7 days.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              Every feature, no card, no account. If it earns its place on your stream, keep it for $
              {siteConfig.licencePrice} once.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-16 px-6 py-20 sm:py-24">
        {/* Download card */}
        <Reveal>
          <div className="rounded-2xl border border-cyan-400/30 bg-white/[0.03] p-8 text-center shadow-[0_0_60px_-20px_rgba(34,211,238,0.4)] sm:p-10">
            <LaunchBadge />
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">Start your free trial</h2>
            <p className="mt-2 text-sm text-zinc-400">7 days · every feature · no card · no account</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={siteConfig.downloadUrl}
                className={`${BTN} bg-cyan-400 text-[#05070A] hover:bg-cyan-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]`}
              >
                <Download className="h-4 w-4" aria-hidden />
                Download for Windows
              </a>
              <Link href="/buy" className={`${BTN} border border-white/15 text-zinc-100 hover:border-white/30 hover:bg-white/5`}>
                Buy a licence — ${siteConfig.licencePrice}
              </Link>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              setup.exe · {release.sizeMb} MB · released {release.date} · need an MSI?{' '}
              <a href={release.msiUrl} className={A}>
                Download the .msi
              </a>
            </p>
            {siteConfig.demoUrl && (
              <p className="mt-4 text-sm text-zinc-400">
                Not ready to install?{' '}
                <a href={siteConfig.demoUrl} target="_blank" rel="noopener noreferrer" className={`font-semibold ${A}`}>
                  Try the live demo in your browser
                </a>{' '}
                — sample data, nothing to install.
              </p>
            )}
          </div>
        </Reveal>

        {/* Verify */}
        <Reveal>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-zinc-100">
              <ShieldCheck className="h-4 w-4 text-cyan-400" aria-hidden />
              Check the file is ours
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              The installer is not code-signed yet, so Windows SmartScreen may warn about it. Before
              running it, compare its SHA-256 with the value below. In PowerShell, in your Downloads
              folder:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-black/40 px-4 py-3 font-mono text-xs text-zinc-300">
              {`Get-FileHash .\\streamerOS_${release.version}_x64-setup.exe`}
            </pre>
            <dl className="mt-4 space-y-3 text-xs">
              <div>
                <dt className="font-mono uppercase tracking-widest text-zinc-500">setup.exe</dt>
                <dd className="mt-1 break-all font-mono text-zinc-200">{release.sha256Exe}</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-widest text-zinc-500">.msi</dt>
                <dd className="mt-1 break-all font-mono text-zinc-200">{release.sha256Msi}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              A streamerOS download offered anywhere else, or with a different hash, did not come
              from this site. More on{' '}
              <Link href="/trust" className={A}>
                how to verify what it does
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </div>

      <ScreenshotStrip
        heading="What lands on your desktop."
        blurb={`streamerOS ${release.version}, captured running on Windows.`}
        shots={[SHOTS.dashboard, SHOTS.autoDirector, SHOTS.obsBridge, SHOTS.viralMoments, SHOTS.sponsorCrm]}
      />

      <div className="mx-auto max-w-3xl space-y-16 px-6 pb-20">
        {/* System requirements */}
        <Reveal>
          <h2 className="text-xl font-semibold tracking-tight">System requirements</h2>
          <p className="mt-2 text-sm text-zinc-400">
            The core app measured about 1.8% CPU in the developer’s own benchmark. Without a GPU or
            Ollama, everything except the local AI features (AI Sidekick, Sentiment Horizon, Viral
            Engine) still works.
          </p>
          <div className="mt-4 divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
            {REQUIREMENTS.map((req) => (
              <div key={req.label} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">{req.label}</span>
                <span className="text-sm text-zinc-200">{req.value}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Install steps */}
        <Reveal>
          <h2 className="text-xl font-semibold tracking-tight">Installing</h2>
          <ol className="mt-4 space-y-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-mono text-sm font-semibold text-cyan-400">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* After the trial */}
        <Reveal>
          <h2 className="text-xl font-semibold tracking-tight">When the trial ends</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-400">
            <p>
              Nothing is deleted. The dashboard, Clip Library, Chat Archive and your last
              stream&apos;s report stay open, and the AI Sidekick keeps answering up to 10 messages a
              day. The live features lock until you{' '}
              <Link href="/buy" className={A}>
                buy a licence
              </Link>{' '}
              (${siteConfig.licencePrice} once). The optional{' '}
              <Link href="/pricing" className={A}>
                Care Plan
              </Link>{' '}
              (${siteConfig.carePlanPrice}/year) adds every new version and priority support.
            </p>
            <p>
              Pre-registered before launch? Email us for your founding-member 3-month trial code — it
              goes in the same “Enter key” box.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <p className="text-center text-sm text-zinc-500">
            What changed in each version is in the{' '}
            <Link href="/changelog" className={A}>
              changelog
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </main>
  );
}
