import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import Pricing from '@/components/Pricing';
import { Reveal } from '@/components/Reveal';
import FeatureFaq from '@/components/FeatureFaq';
import JsonLd from '@/components/JsonLd';
import { breadcrumbJsonLd, type FaqEntry } from '@/lib/seo';
import { SITE_URL } from '@/config/site';

export const metadata: Metadata = {
  // Root layout applies the `%s · streamerOS` template.
  title: 'Pricing — $29 Once, Not a Subscription',
  description:
    'streamerOS costs $29 one time after a free 7-day trial with every feature. ' +
    'An optional $100/year Care Plan adds new versions and priority support.',
  alternates: { canonical: `${SITE_URL}/pricing` },
};

const FAQ_ITEMS: FaqEntry[] = [
  {
    q: 'Is streamerOS a subscription?',
    a: 'No. A licence is $29, paid once, and it never expires or stops working. The only yearly option is the Care Plan ($100/year), and it is optional: it adds new versions released during your year, priority email support and prioritised feature requests. It does not renew unless you ask, and if you stop, your licence keeps working.',
  },
  {
    q: 'What do I get in the free trial?',
    a: 'Everything, with no card required — the Live Cockpit, Auto-Hype Director and OBS control, the Clip Library and Shorts Factory, the AI Sidekick with Creator Memory, the Viral Engine, Aura overlays, Brand Guard, and the sponsor CRM and media kit. It runs 7 days from first launch. Founding members who pre-registered before launch can ask for a 3-month code.',
  },
  {
    q: 'What happens when the trial ends?',
    a: 'The features that act during a live stream — OBS control and automation, the live chat monitors, overlays, Shorts Factory, Brand Guard and the AI’s actions — lock until you enter a licence key. Your own data does not: the dashboard with your imported analytics, the Clip Library, the Chat Archive and your last stream’s report stay open, and the AI Sidekick keeps answering up to 10 messages a day. Nothing is deleted, and nothing is charged — there is no card on file.',
  },
  {
    q: 'How do I buy?',
    a: 'There is no online checkout yet. Click “Enter key” on the app’s trial banner to see your Installation ID, then send it through the order form on the Buy page (or by email). You get payment details back, and once paid, a key made for that PC.',
  },
  {
    q: 'Do I need an account to buy or run it?',
    a: 'No. When you buy, you send the Installation ID the app shows you, and your key is made for that PC. The key is verified offline, so there is no account, no login and no activation server — and streamerOS never needs the network to stay licensed.',
  },
  {
    q: 'Does the $29 licence cover every feature?',
    a: 'Yes. Every feature in the version you buy is included — Shorts Factory, Brand Guard and Creator Memory too — with no add-ons, plus bug-fix updates to that version. New versions come with the optional Care Plan. Founding members get the next major version included either way.',
  },
  {
    q: 'What is a founding member?',
    a: 'Anyone who pre-registered before the 29 November 2026 launch. Founding members get a 3-month trial instead of 7 days (email us for the code), the next major version included in their $29 licence, and a 14-day no-questions refund.',
  },
  {
    q: 'Can I use one licence on more than one PC?',
    a: 'Each key is made for one PC’s Installation ID, so it will not activate on a second machine. If you run a separate gaming PC and streaming PC, get in touch before you buy. Reinstalled Windows or replaced your motherboard? Send us your new Installation ID with your order details and we will reissue the key.',
  },
];

// Framed around the business model rather than feature checklists: the question
// a $29 one-time purchase has to answer is "versus renting it" and "versus free".
const MODEL_ROWS = [
  { label: 'What you pay', streameros: '$29 once (Care Plan optional)', subscription: 'Every month, forever', free: 'Nothing' },
  { label: 'Stops working if you stop paying', streameros: 'No', subscription: 'Yes', free: 'No' },
  { label: 'Needs an account', streameros: 'No', subscription: 'Yes', free: 'Usually' },
  { label: 'Runs with the network unplugged', streameros: 'Yes', subscription: 'No', free: 'Rarely' },
  { label: 'Your chat and audio leave your PC', streameros: 'Never', subscription: 'Yes', free: 'Often' },
];

const CAVEATS = [
  { ok: false, text: 'Windows 10 and 11 only. macOS and Linux are not supported and are not close.' },
  { ok: false, text: 'The local AI features want an RTX 3060-class GPU. Everything else runs on far less.' },
  { ok: false, text: 'It is a companion to OBS Studio, not a replacement for it. You still need OBS.' },
  { ok: true, text: 'The trial is the real product, not a demo — decide with it before you pay anything.' },
  { ok: true, text: 'No card is taken to start, so nothing can auto-charge you when the trial ends.' },
];

export default function PricingPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Pricing', path: '/pricing' }])} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] opacity-50" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">Pricing</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              $29 once. Then it&rsquo;s yours.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              Try the whole cockpit free for 7 days — every feature, no card. Keep it for
              $29 once, and add the optional Care Plan only if you want every new version.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The tiers themselves — the same component the homepage renders, so the
          price can never drift between the two places people look for it. */}
      <Pricing />

      {/* Business-model comparison */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:py-24">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              What you are actually buying.
            </h2>
            <p className="mt-3 max-w-xl text-zinc-400">
              Most streaming tools are either a monthly bill or free because you are
              the product. streamerOS is neither. For a feature-by-feature view, see{' '}
              <Link href="/vs/streamlabs" className="text-cyan-400 underline underline-offset-2">
                streamerOS vs Streamlabs
              </Link>
              .
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="border-b border-white/15 px-4 py-3 text-left font-medium text-zinc-500" />
                    <th className="border-b border-cyan-400/40 bg-cyan-400/[0.06] px-4 py-3 text-left font-semibold text-cyan-300">
                      streamerOS
                    </th>
                    <th className="border-b border-white/15 px-4 py-3 text-left font-semibold text-zinc-300">
                      Subscription tools
                    </th>
                    <th className="border-b border-white/15 px-4 py-3 text-left font-semibold text-zinc-300">
                      Free cloud tools
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MODEL_ROWS.map((row) => (
                    <tr key={row.label}>
                      <th
                        scope="row"
                        className="border-b border-white/5 px-4 py-3.5 text-left font-medium text-zinc-300"
                      >
                        {row.label}
                      </th>
                      <td className="border-b border-white/5 bg-cyan-400/[0.03] px-4 py-3.5 text-zinc-100">
                        {row.streameros}
                      </td>
                      <td className="border-b border-white/5 px-4 py-3.5 text-zinc-400">
                        {row.subscription}
                      </td>
                      <td className="border-b border-white/5 px-4 py-3.5 text-zinc-400">{row.free}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stated plainly, because finding this out after paying is what turns a
          $29 purchase into a refund request and a bad review. */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Before you buy, know this.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-4">
              {CAVEATS.map((row) => (
                <li key={row.text} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                  {row.ok ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" strokeWidth={2.5} aria-hidden />
                  ) : (
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" strokeWidth={2.5} aria-hidden />
                  )}
                  {row.text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 text-sm text-zinc-500">
              Full details in the{' '}
              <Link href="/download" className="text-cyan-400 underline underline-offset-2">
                system requirements
              </Link>{' '}
              and the{' '}
              <Link href="/terms" className="text-cyan-400 underline underline-offset-2">
                licence terms
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <FeatureFaq items={FAQ_ITEMS} />

      {/* CTA */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Try it on your next stream.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              7 days, every feature, no card. Decide with the real thing.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#05070A] transition hover:bg-cyan-300"
              >
                Download free trial
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/buy"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-white/30 hover:bg-white/5"
              >
                Buy a licence
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
