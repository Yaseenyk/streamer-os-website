import type { Metadata } from 'next';
import Link from 'next/link';
import BuyForm from '@/components/BuyForm';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Buy a licence',
  description: `Buy a streamerOS licence for $${siteConfig.licencePrice} once, with an optional $${siteConfig.carePlanPrice}/year Care Plan. Send your Installation ID and get a key made for your PC.`,
  alternates: { canonical: 'https://streamerosai.com/buy' },
};

const STEPS = [
  {
    title: 'Copy your Installation ID',
    body: 'In streamerOS, click “Enter key” on the trial banner (or open any locked feature). Your Installation ID is at the top, with a Copy button.',
  },
  {
    title: 'Send the order below',
    body: 'Pick a plan and paste the ID. You get payment details back by email — there is no checkout on this site yet.',
  },
  {
    title: 'Paste your key and Activate',
    body: 'Once paid, you receive a key made for that PC. Paste it into the same box and press Activate. It is checked offline; no account is created.',
  },
];

const H2 = 'text-lg font-semibold text-zinc-100';
const P = 'mt-2 text-sm leading-relaxed text-zinc-400';
const A = 'text-cyan-400 hover:underline';

export default function BuyPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24 sm:py-32">
      <section className="text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-400/80">streamerOS v{siteConfig.release.version}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Buy a licence</h1>
        <p className="mt-4 text-zinc-400">
          ${siteConfig.licencePrice} once to keep streamerOS for good. Add the optional Care Plan for $
          {siteConfig.carePlanPrice} a year if you want every new version, priority support and your
          feature requests first.
        </p>
        <p className="mt-3 text-sm text-zinc-500">
          Haven&apos;t tried it?{' '}
          <Link href="/download" className={A}>
            Download the free 7-day trial
          </Link>{' '}
          first.
        </p>
      </section>

      <ol className="mt-12 space-y-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-semibold text-cyan-400">
              {i + 1}
            </span>
            <div>
              <h2 className="text-sm font-semibold text-zinc-100">{step.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div id="care-plan" className="mt-10 scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8">
        <BuyForm />
      </div>

      <section className="mt-14 space-y-8">
        <div>
          <h2 className={H2}>What the licence covers</h2>
          <p className={P}>
            Every feature in the version you buy, on one PC, for as long as you use it. It never
            stops working and never phones home. Bug-fix updates to that version are included.
            Moving to a new PC? Send the new Installation ID and the key is reissued.
          </p>
        </div>
        <div>
          <h2 className={H2}>What the Care Plan adds</h2>
          <p className={P}>
            For ${siteConfig.carePlanPrice} a year: every new version released during your year,
            priority email support, and your feature requests at the front of the list. It is
            optional and does not renew on its own — you are asked each year. If you stop, your
            licence keeps working on the last version you received.
          </p>
        </div>
        <div>
          <h2 className={H2}>Refunds</h2>
          <p className={P}>
            The 7-day trial runs every feature, so you can be sure before you pay; after that,
            purchases are final except where the law that applies to you requires a refund.
            Pre-registered before launch? Founding members keep their 14-day no-questions refund.
            See the{' '}
            <Link href="/terms" className={A}>
              terms
            </Link>
            .
          </p>
        </div>
        <div>
          <h2 className={H2}>Prefer email?</h2>
          <p className={P}>
            Send the same details to{' '}
            <a href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent('Licence order')}`} className={A}>
              {siteConfig.contactEmail}
            </a>
            . You will never be asked for a card number or password by email.
          </p>
        </div>
      </section>
    </main>
  );
}
