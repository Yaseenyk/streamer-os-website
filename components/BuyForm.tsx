'use client';

import { useEffect, useState } from 'react';
import ContactForm from '@/components/ContactForm';
import { siteConfig } from '@/config/site';

type Plan = 'licence' | 'licence-care' | 'care';

const PLANS: { value: Plan; label: string; price: string; note: string }[] = [
  {
    value: 'licence',
    label: 'Licence',
    price: `$${siteConfig.licencePrice} once`,
    note: 'Keep the version you buy, for good.',
  },
  {
    value: 'licence-care',
    label: 'Licence + Care Plan',
    price: `$${siteConfig.licencePrice + siteConfig.carePlanPrice} first year`,
    note: `Then $${siteConfig.carePlanPrice}/year only if you renew.`,
  },
  {
    value: 'care',
    label: 'Care Plan only',
    price: `$${siteConfig.carePlanPrice} / year`,
    note: 'Already have a licence.',
  },
];

const ORDER_SUBJECT: Record<Plan, string> = {
  licence: `Licence order ($${siteConfig.licencePrice})`,
  'licence-care': `Licence + Care Plan order ($${siteConfig.licencePrice + siteConfig.carePlanPrice})`,
  care: `Care Plan order ($${siteConfig.carePlanPrice}/year)`,
};

function orderMessage(plan: Plan): string {
  const what =
    plan === 'care'
      ? 'I already have a streamerOS licence and would like to add the Care Plan.'
      : plan === 'licence-care'
        ? 'I would like to buy a streamerOS licence with the Care Plan.'
        : 'I would like to buy a streamerOS licence.';
  return `${what}\n\nMy Installation ID: \n\nCountry (for the invoice): \n`;
}

/**
 * The order form. There is no checkout: the buyer sends the plan and their
 * Installation ID through the normal contact form, gets payment details back by
 * email, and receives a key made for that PC. `#care-plan` in the URL preselects
 * the Care Plan.
 */
export default function BuyForm() {
  const [plan, setPlan] = useState<Plan>('licence');

  useEffect(() => {
    if (window.location.hash === '#care-plan') setPlan('licence-care');
  }, []);

  return (
    <div>
      <fieldset>
        <legend className="text-sm font-medium text-slate-300">What would you like?</legend>
        <div className="mt-3 grid gap-2.5">
          {PLANS.map((p) => (
            <label
              key={p.value}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                plan === p.value ? 'border-cyan-400/60 bg-cyan-400/[0.06]' : 'border-white/10 hover:border-white/25'
              }`}
            >
              <input
                type="radio"
                name="plan"
                value={p.value}
                checked={plan === p.value}
                onChange={() => setPlan(p.value)}
                className="mt-1 accent-cyan-400"
              />
              <span className="flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="text-sm font-semibold text-zinc-100">{p.label}</span>
                  <span className="font-mono text-sm text-cyan-300">{p.price}</span>
                </span>
                <span className="mt-0.5 block text-xs text-zinc-400">{p.note}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        {/* Keyed by plan so the pre-filled message follows the choice. */}
        <ContactForm
          key={plan}
          subject={ORDER_SUBJECT[plan]}
          messageLabel="Your order"
          defaultMessage={orderMessage(plan)}
          submitLabel="Send order"
          successText="Order received. You’ll get payment details by email, then your key."
        />
      </div>
    </div>
  );
}
