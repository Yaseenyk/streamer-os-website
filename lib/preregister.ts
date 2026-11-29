import { gaEvent } from './ga';
import { sendToInbox } from './inbox';

// Email-list capture. Before the 29 Nov 2026 launch this was the
// pre-registration list (those signups are the "founding members"); since launch
// the site's CTAs go to /download, and this remains for the release-news dialog
// (components/PreRegisterDialog) and the optional signup-profile answers. The
// exported names are kept so existing imports keep working. There is exactly
// one place that knows how a signup is delivered.
//
// Every signup is saved first in the owner's form inbox (lib/inbox.ts), his own
// database, which is the record. The channels below run alongside it, and a
// signup counts as done when the inbox or that channel accepted it.
//
// List delivery: NEXT_PUBLIC_PREREGISTER_ENDPOINT. Point it at a real list
// provider (ConvertKit, Buttondown, Loops, MailerLite…) so subscribers land in a
// list that can be segmented and mailed when a release ships, and so they get a
// confirmation of their own. It receives {email, source} as JSON. Inlined at
// build time, like every NEXT_PUBLIC_ value on a static export.
//
// Without it: EmailJS to the contact inbox, as a notification. It captures the address, but an inbox
// is not a list — there is nothing to send from except copy-paste, and
// the subscriber gets no receipt, so a typo'd address is lost silently. The
// public key is safe to expose; that's EmailJS's design.
const PREREGISTER_ENDPOINT = process.env.NEXT_PUBLIC_PREREGISTER_ENDPOINT ?? '';
const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const EMAILJS_SERVICE = 'service_560nh3i';
const EMAILJS_TEMPLATE = 'template_dyb1k4x';
const EMAILJS_PUBLIC_KEY = 'mB56akvK2qStLNadU';
const PREREGISTER_INBOX = 'contact@streamerosai.com';

export const SIGNUP_ERROR =
  'Something went wrong — you weren’t added to the list. Please try again in a moment.';

/**
 * Send one email signup (named for its pre-launch use). `source` records which surface converted (e.g.
 * `blog:best-obs-settings-for-low-cpu-streaming`, `hero`, `modal`) so the
 * inbox shows which pages actually earn signups — otherwise every lead looks
 * identical and there is no way to tell what is working.
 */
export async function submitPreRegistration(email: string, source: string): Promise<void> {
  const channel = (PREREGISTER_ENDPOINT
    ? fetch(PREREGISTER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, source }),
      })
    : fetch(EMAILJS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE,
          template_id: EMAILJS_TEMPLATE,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            name: 'streamerOS Pre-Registration',
            email,
            message: `New streamerOS pre-registration from ${email} (source: ${source})`,
            to_email: PREREGISTER_INBOX,
            reply_to: email,
          },
        }),
      })
  ).then((r) => r.ok, () => false);
  const [saved, delivered] = await Promise.all([
    sendToInbox({ form: 'preregister', email, extra: { source } }),
    channel,
  ]);
  if (!saved && !delivered) {
    throw new Error('Neither the inbox nor the pre-registration channel accepted the signup');
  }

  trackSignup(source);
}

/**
 * Optional answers asked on the thank-you screen, after the email is already
 * captured — asking up front would cost signups. They tell us which pages
 * bring actual OBS streamers rather than readers, by platform.
 */
export interface SignupProfile {
  platform: 'twitch' | 'youtube' | 'both' | 'not-yet';
  usesObs: 'yes' | 'no';
}

export async function submitSignupProfile(email: string, source: string, profile: SignupProfile): Promise<void> {
  const saved = sendToInbox({
    form: 'preregister-profile',
    email,
    extra: { platform: profile.platform, uses_obs: profile.usesObs, source },
  });
  try {
    if (PREREGISTER_ENDPOINT) {
      await fetch(PREREGISTER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, source, platform: profile.platform, uses_obs: profile.usesObs }),
      });
    } else {
      await fetch(EMAILJS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE,
          template_id: EMAILJS_TEMPLATE,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            name: 'streamerOS Pre-Registration Profile',
            email,
            message: `Profile for ${email} (source: ${source}): streams on ${profile.platform}, uses OBS: ${profile.usesObs}`,
            to_email: PREREGISTER_INBOX,
            reply_to: email,
          },
        }),
      });
    }
  } catch {
    // The signup already succeeded; a lost optional answer is not worth an error.
  }
  await saved;
  try {
    const plausible = (window as unknown as {
      plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    }).plausible;
    plausible?.('Signup Profile', { props: { source, platform: profile.platform, uses_obs: profile.usesObs } });
  } catch {
    // Analytics must never surface to the visitor.
  }
}

/**
 * Report the conversion to Plausible with the surface that earned it.
 *
 * The source is already written into the notification email, but an inbox
 * cannot be counted. This is what makes "which page actually earns signups"
 * answerable — create a goal named `Signup` in Plausible to see it broken down
 * by source. Analytics must never be able to break a signup, so it is fired
 * after the send succeeded and every failure is swallowed.
 */
function trackSignup(source: string): void {
  try {
    const plausible = (window as unknown as {
      plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    }).plausible;
    plausible?.('Signup', { props: { source } });
    gaEvent('generate_lead', { form_name: 'pre-register', cta_text: source });
  } catch {
    // Never let a blocked or missing analytics script surface to the visitor.
  }
}
