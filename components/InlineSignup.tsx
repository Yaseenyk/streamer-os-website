'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Download, ShieldCheck } from 'lucide-react';
import { submitSignupProfile, type SignupProfile } from '@/lib/preregister';

/**
 * The trust line under every email field. It answers the three objections a
 * visitor has at the moment of signing up: is there a catch, who is behind it,
 * and why might Windows warn about it later.
 */
export function SignupTrustLine({ centered = false }: { centered?: boolean }) {
  return (
    <p className={`mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-zinc-400 ${centered ? 'mx-auto max-w-md' : ''}`}>
      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>
        Free for 7 days, no card, no account. Built by one developer,{' '}
        <Link href="/about" className="text-zinc-300 underline underline-offset-2">
          Yaseen Khatib
        </Link>
        . The installer is not code-signed yet, so Windows may warn on first install —{' '}
        <Link href="/trust" className="text-zinc-300 underline underline-offset-2">
          how to verify it
        </Link>
        .
      </span>
    </p>
  );
}

const PLATFORMS: { value: SignupProfile['platform']; label: string }[] = [
  { value: 'twitch', label: 'Twitch' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'both', label: 'Both' },
  { value: 'not-yet', label: 'Not streaming yet' },
];

/**
 * Optional follow-up shown after the email is captured, so it never costs a
 * signup. Two taps; skipping it is fine.
 */
export function SignupProfileQuestion({ email, source }: { email: string; source: string }) {
  const [platform, setPlatform] = useState<SignupProfile['platform'] | null>(null);
  const [done, setDone] = useState(false);

  const choiceClass =
    'rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 ' +
    INTERACTIVE;

  if (done) {
    return <p className="mt-3 text-xs text-zinc-400">Thanks — that helps us build for how you stream.</p>;
  }

  const answer = (usesObs: SignupProfile['usesObs']) => {
    if (!platform) return;
    setDone(true);
    void submitSignupProfile(email, source, { platform, usesObs });
  };

  return (
    <div className="mt-4 text-left">
      <p className="text-xs font-medium text-zinc-300">
        {platform ? 'And do you stream with OBS Studio?' : 'Optional: where do you stream?'}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {platform
          ? (['yes', 'no'] as const).map((v) => (
              <button key={v} type="button" onClick={() => answer(v)} className={choiceClass}>
                {v === 'yes' ? 'Yes, OBS' : 'Something else'}
              </button>
            ))
          : PLATFORMS.map((p) => (
              <button key={p.value} type="button" onClick={() => setPlatform(p.value)} className={choiceClass}>
                {p.label}
              </button>
            ))}
      </div>
    </div>
  );
}

const INTERACTIVE =
  'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A]';

interface InlineSignupProps {
  /** Which surface this form sits on — recorded with the lead. */
  source: string;
  /** Headline. Keep it about the reader's problem, not the product. */
  heading?: string;
  /** One line of supporting copy. */
  blurb?: string;
  /** Submit button label. */
  cta?: string;
  /**
   * `card` is the bordered block used at the end of a blog post. `bare` drops
   * the chrome for places that already have their own headline — the hero,
   * where the field replaces a button that used to open a modal.
   */
  variant?: 'card' | 'bare';
  className?: string;
}

/**
 * The end-of-content CTA. Pre-launch this was an email capture for the
 * pre-registration list; since the v1.0 launch (29 Nov 2026) the product
 * exists, so it sends readers to the download page instead. Same props as
 * before so every call site (blog posts, home, download, blog index) keeps
 * working; `source` is kept for analytics tagging of the click.
 */
export default function InlineSignup({
  source,
  heading,
  blurb,
  cta = 'Download free trial',
  variant = 'card',
  className = '',
}: InlineSignupProps) {
  const isBare = variant === 'bare';
  const shell = isBare
    ? ''
    : 'rounded-2xl border border-cyan-400/20 bg-[linear-gradient(135deg,rgba(34,211,238,0.07),rgba(168,85,247,0.05))] p-6 sm:p-8';

  return (
    <aside className={`${shell} ${className}`.trim()}>
      {heading && (
        <h2 className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">{heading}</h2>
      )}
      {blurb && <p className="mt-2 text-sm leading-relaxed text-zinc-400">{blurb}</p>}

      <div className={`flex flex-col gap-2.5 sm:flex-row ${heading || blurb ? 'mt-5' : ''} ${isBare ? 'justify-center' : ''}`}>
        <Link
          href="/download"
          data-cta-source={source}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#05070A] transition hover:bg-cyan-300 ${INTERACTIVE}`}
        >
          <Download className="h-4 w-4" aria-hidden />
          {cta}
        </Link>
        <Link
          href="/pricing"
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-white/30 hover:bg-white/5 ${INTERACTIVE}`}
        >
          $29 once to keep it
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <SignupTrustLine centered={isBare} />
    </aside>
  );
}
