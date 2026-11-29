import Link from 'next/link';
import { Check, Heart, LifeBuoy, Download } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { LaunchBadge } from '@/components/PreRegisterModal';

interface Tier {
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  features: string[];
  cta: string;
  href: string;
  featured: boolean;
  icon: 'download' | 'heart' | 'care';
}

// v1.0 launched 29 Nov 2026. There is no checkout yet: buying goes through the
// contact form on /buy, because each key is made for the buyer's Installation
// ID and emailed back. Prices come from siteConfig so they can't drift.
const TIERS: Tier[] = [
  {
    name: 'Free Trial',
    price: '$0',
    cadence: '7 days, no card',
    tagline: 'The whole cockpit, unlocked, for a week. Nothing is held back.',
    features: [
      'Every feature, no restrictions',
      'No credit card, no account',
      'Runs entirely on your PC',
      'When it ends, your own data stays readable',
    ],
    cta: 'Download free trial',
    href: '/download',
    featured: false,
    icon: 'download',
  },
  {
    name: 'Licence',
    price: `$${siteConfig.licencePrice}`,
    cadence: 'one-time',
    tagline: 'Pay once and keep the version you buy, for good.',
    features: [
      'Every feature in your version, unlocked for good — Shorts Factory, Brand Guard and Creator Memory included',
      'Verified offline on your PC — no account and no activation server',
      'Keeps working with the network unplugged',
      'Made for one PC; moved to a new PC? We reissue it',
    ],
    cta: 'Buy a licence',
    href: '/buy',
    featured: true,
    icon: 'heart',
  },
  {
    name: 'Care Plan',
    price: `$${siteConfig.carePlanPrice}`,
    cadence: 'per year · optional',
    tagline: 'For streamers who want every new version and a direct line.',
    features: [
      'Every new version and update released during your year',
      'Priority support by email',
      'Your feature requests go to the front of the list',
      'Stop any time — your licence keeps working',
    ],
    cta: 'Add the Care Plan',
    href: '/buy#care-plan',
    featured: false,
    icon: 'care',
  },
];

const ICONS = { download: Download, heart: Heart, care: LifeBuoy };

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <div className="sos-reveal mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Try it free. Pay once to keep it.
        </h2>
        <p className="mt-4 text-zinc-400">
          Every feature free for 7 days. Keep it for ${siteConfig.licencePrice} once — no account,
          no cloud. Want every new version and priority help? Add the optional Care Plan for $
          {siteConfig.carePlanPrice} a year.
        </p>
        <LaunchBadge className="mt-6" />
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {TIERS.map((tier) => {
          const Icon = ICONS[tier.icon];
          return (
            <div
              key={tier.name}
              id={tier.icon === 'care' ? 'care-plan-tier' : undefined}
              className={`sos-reveal relative flex flex-col rounded-2xl border bg-white/[0.03] p-8 ${
                tier.featured
                  ? 'border-purple-500/40 shadow-[0_0_60px_-15px_rgba(168,85,247,0.45)] ring-2 ring-purple-500'
                  : 'border-white/10'
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-8 inline-flex items-center gap-1 rounded-full bg-purple-500 px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}

              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-zinc-400">{tier.tagline}</p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight">{tier.price}</span>
                <span className="text-sm text-zinc-500">{tier.cadence}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? 'text-purple-400' : 'text-cyan-400'}`}
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={tier.href}
                className={`mt-8 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  tier.featured
                    ? 'bg-purple-500 text-white hover:bg-purple-400 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                    : tier.icon === 'download'
                      ? 'bg-cyan-400 text-[#05070A] hover:bg-cyan-300'
                      : 'border border-white/15 text-zinc-100 hover:border-white/30 hover:bg-white/5'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {tier.cta}
              </Link>
              {tier.icon === 'care' && (
                <p className="mt-3 text-center text-xs text-zinc-500">Added to a licence. Renews only if you ask.</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Promises made to the pre-registration list are kept after launch. */}
      <p className="sos-reveal mx-auto mt-10 max-w-2xl rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] px-5 py-4 text-center text-sm leading-relaxed text-zinc-300">
        <strong className="text-zinc-100">Pre-registered before launch?</strong> You&apos;re a founding member:
        email us for your 3-month trial code, and your ${siteConfig.licencePrice} licence includes the next major
        version and a 14-day refund — no Care Plan needed for that.
      </p>

      {/* What survives the trial. Telling people up front that their own data is
          never held hostage removes the main reason not to start one. */}
      <p className="sos-reveal mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-zinc-400">
        Trial over and not ready to buy? Your data is never locked away. The
        dashboard, Clip Library, Chat Archive and your last stream&apos;s report
        stay open, and the AI Sidekick keeps answering up to 10 messages a day.{' '}
        <Link href="/pricing" className="text-cyan-400 underline underline-offset-2">
          How the free tier works
        </Link>
        .
      </p>
    </section>
  );
}
