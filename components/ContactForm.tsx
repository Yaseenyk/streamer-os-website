'use client';

import { useState, type FormEvent } from 'react';
import { gaEvent } from '@/lib/ga';
import { sendToInbox } from '@/lib/inbox';

// Saved first in the owner's form inbox (lib/inbox.ts), which is the record.
// Also sent via EmailJS's REST API (client-side, works on the static export) to
// the site contact inbox, as a notification only. Native fetch keeps the bundle lean — no SDK. The
// public key is safe to expose; that's EmailJS's design.
const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const EMAILJS_SERVICE = 'service_560nh3i';
const EMAILJS_TEMPLATE = 'template_dyb1k4x';
const EMAILJS_PUBLIC_KEY = 'mB56akvK2qStLNadU';
const CONTACT_INBOX = 'contact@streamerosai.com';

// Shared glassmorphic field styling.
const FIELD_CLASS =
  'w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 text-white ' +
  'placeholder-slate-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 ' +
  'outline-none rounded-lg p-3';

interface ContactFormProps {
  /** Fixed subject; hides the subject field (e.g. a program application). */
  subject?: string;
  nameLabel?: string;
  namePlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  successText?: string;
  /** Pre-filled message body (e.g. the licence order template on /buy). */
  defaultMessage?: string;
}

export default function ContactForm({
  subject: fixedSubject,
  nameLabel = 'Name',
  namePlaceholder = 'Your name',
  messageLabel = 'Message',
  messagePlaceholder = 'Tell us more…',
  submitLabel = 'Send message',
  successText = 'Transmission received. We’ll be in touch.',
  defaultMessage,
}: ContactFormProps = {}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    // Read the form synchronously — `e.currentTarget` is nulled out once the
    // handler yields at the first `await`.
    const formData = new FormData(e.currentTarget);

    // Honeypot — bots fill this hidden field. Report success without sending.
    if (formData.get('_gotcha')) {
      setIsSuccess(true);
      return;
    }

    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const subject = fixedSubject ?? String(formData.get('subject') ?? '');
    const message = String(formData.get('message') ?? '');

    setIsSubmitting(true);
    try {
      // The inbox is the record; the email is a best-effort notification. Success
      // when either one got the message, an error only when both failed.
      const [saved, emailed] = await Promise.all([
        sendToInbox({ form: 'contact', name, email, message, extra: subject ? { subject } : undefined }),
        fetch(EMAILJS_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE,
            template_id: EMAILJS_TEMPLATE,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              name,
              email,
              message: `Subject: ${subject}\n\n${message}`,
              to_email: CONTACT_INBOX,
              reply_to: email,
            },
          }),
        }).then((r) => r.ok, () => false),
      ]);
      if (!saved && !emailed) {
        throw new Error('Neither the inbox nor EmailJS accepted the message');
      }
      gaEvent('generate_lead', { form_name: 'contact' });
      setIsSuccess(true);
    } catch {
      setErrorMessage(
        "Something went wrong — your message wasn't sent. Please try again in a moment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div
        role="status"
        className="rounded-lg border border-cyan-400/30 bg-cyan-400/[0.06] p-8 text-center"
      >
        <p className="text-lg font-semibold text-white">
          {successText}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} data-clarity-mask="true" className="flex flex-col gap-5">
      {/* Honeypot: hidden from humans, bots tend to fill it in. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: 'none' }}
      />

      {errorMessage && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300"
        >
          {errorMessage}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-300">
          {nameLabel}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder={namePlaceholder}
          className={FIELD_CLASS}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-300">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className={FIELD_CLASS}
        />
      </div>

      {!fixedSubject && (
        <div className="flex flex-col gap-2">
          <label htmlFor="subject" className="text-sm font-medium text-slate-300">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            placeholder="What's this about?"
            className={FIELD_CLASS}
          />
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-300">
          {messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder={messagePlaceholder}
          defaultValue={defaultMessage}
          className={`${FIELD_CLASS} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 inline-flex cursor-pointer items-center justify-center rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#05070A] transition-all duration-200 hover:bg-cyan-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:shadow-none"
      >
        {isSubmitting ? 'Sending…' : submitLabel}
      </button>
    </form>
  );
}
