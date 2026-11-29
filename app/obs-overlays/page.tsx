import type { Metadata } from 'next';
import { Clapperboard, Palette, Sparkles, Type } from 'lucide-react';
import UseCaseLayout from '@/components/UseCaseLayout';
import { SHOTS } from '@/lib/shots';

// Keyword research (29 Nov 2026): "stream overlay" 4,400/mo, "starting soon
// screen" 1,000 (KD 29), "obs stream overlay" 880, "obs lower thirds" 260 (KD 6).
// Overlays are part of the paid app after the trial, so the page never calls
// them "free overlays" — it says "free to try".
export const metadata: Metadata = {
  title: 'OBS Overlays: Starting Soon Screens, Lower Thirds & Goal Bars',
  description:
    'Ready-made OBS overlays and stream scenes — Starting Soon, BRB and end screens, name lower thirds, subscriber goal bars — edited in one app and sent to OBS as a browser source. Free 7-day trial.',
  alternates: { canonical: 'https://streamerosai.com/obs-overlays' },
};

export default function ObsOverlaysPage() {
  return (
    <UseCaseLayout
      crumb={{ name: 'OBS overlays', path: '/obs-overlays' }}
      kicker="OBS overlays & stream screens"
      title="Starting Soon screens, lower thirds and goal bars — ready for OBS."
      intro="Aura Studio in streamerOS is a board of ready-made stream scenes and overlays. Pick one, change the text and colours, and send it to OBS. No design tools, no overlay subscription, no account on someone else's website."
      problem={{
        heading: 'Overlays should not be a monthly bill',
        paragraphs: [
          'Most overlay packs are either a one-off download you then wrestle into OBS, or a web service that hosts your overlay and charges every month to keep it live.',
          'Both leave you editing text in an image editor or a browser dashboard, and both break the moment you change your channel name or colour scheme.',
          'Aura Studio keeps the templates in the app on your PC. Change the text and the look in one place, and OBS shows the result as a browser source served locally.',
        ],
      }}
      cards={[
        {
          icon: Clapperboard,
          title: 'Stream scenes',
          body: 'Starting Soon, Be Right Back and end screens, with your socials, ready to drop in as full scenes.',
        },
        {
          icon: Type,
          title: 'Lower thirds & goals',
          body: 'Name lower thirds, a subscriber goal bar and a like-and-subscribe reminder, edited in place.',
        },
        {
          icon: Palette,
          title: 'Looks that match',
          body: 'Switch every template between looks — from Neon Cyber to Cozy Lo-fi and Soft Minimal — so the set stays consistent.',
        },
        {
          icon: Sparkles,
          title: 'Effects that react to chat',
          body: 'Optional effects shift with the mood of chat, read locally, and preview only when you click — so they never cost CPU in the background.',
        },
      ]}
      shots={{
        heading: 'The overlay board',
        blurb: 'Real captures from v1.0: the Aura Studio templates and the cockpit they sit beside.',
        items: [SHOTS.aura, SHOTS.dashboard, SHOTS.obsBridge],
      }}
      notFor={{
        heading: 'Pick something else if…',
        intro: 'Aura Studio covers the common stream screens and overlays. It is not the right tool when:',
        items: [
          'You want a fully custom, hand-designed brand package — hire a designer for that.',
          'You need animated alert boxes for follows and subs from a hosted alert service.',
          'You stream from macOS or Linux; streamerOS is Windows 10 and 11 only.',
        ],
      }}
      faq={[
        {
          q: 'Are the overlays free?',
          a: 'They are part of streamerOS, which is free for 7 days with every feature and then $29 once. There is no overlay subscription, and the overlays are served from your own PC.',
        },
        {
          q: 'How do I add them to OBS?',
          a: 'Pick a template in Aura Studio, edit the text and look, and send it to OBS — it is added as a browser source that the app serves locally.',
        },
        {
          q: 'Do I get a Starting Soon screen?',
          a: 'Yes — Starting Soon, Be Right Back and end screens are on the board, alongside lower thirds, goal bars and a webcam frame.',
        },
        {
          q: 'Do overlays slow down my stream?',
          a: 'The templates are light browser sources. Animated effects only preview when you click them, so the gallery does not burn CPU while you stream.',
        },
      ]}
      cta={{
        heading: 'Put a Starting Soon screen on your next stream.',
        body: 'Seven days, every template, no card. Edit it, send it to OBS, go live.',
      }}
    />
  );
}
