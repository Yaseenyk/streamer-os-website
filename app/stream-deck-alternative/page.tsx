import type { Metadata } from 'next';
import { LayoutGrid, MousePointerClick, Radio, Workflow } from 'lucide-react';
import UseCaseLayout from '@/components/UseCaseLayout';
import { SHOTS } from '@/lib/shots';

// Keyword research (29 Nov 2026): "stream deck alternative" ~880 US searches a
// month at difficulty 18, and a software-only deck already ranks on page one —
// so a software deck that is part of a bigger app is a credible answer. The
// page must not imply physical keys: streamerOS's deck is on screen.
export const metadata: Metadata = {
  title: 'Stream Deck Alternative — a Software Deck for OBS',
  description:
    'A free-to-try software stream deck for OBS on Windows: every scene as a button, the live scene marked, plus scenes that switch themselves when chat spikes. No hardware to buy.',
  alternates: { canonical: 'https://streamerosai.com/stream-deck-alternative' },
};

export default function StreamDeckAlternativePage() {
  return (
    <UseCaseLayout
      crumb={{ name: 'Stream deck alternative', path: '/stream-deck-alternative' }}
      kicker="Stream deck alternative"
      title="A stream deck for OBS, without the hardware."
      intro="streamerOS turns every OBS scene into a big on-screen button, marks the one that is live, and sits in the same window as your chat. And because it can watch chat, it can switch some scenes for you — which no box of buttons can."
      problem={{
        heading: 'Why people look for an alternative',
        paragraphs: [
          'A hardware deck is a lovely thing, but it is another purchase, another app to configure, and one more device on a desk that is already full. Most small streamers use it for one job: switching OBS scenes.',
          'Software decks cover that job on the screen you already have. The catch with most of them is that they are only a deck: you still decide every cut, by hand, while you are trying to play.',
          'streamerOS gives you the deck and then takes some of the clicking away. The Auto-Hype Director can cut to your hype scene when chat speed spikes or a Super Chat lands, using rules you draw once.',
        ],
      }}
      cards={[
        {
          icon: LayoutGrid,
          title: 'Your scenes as buttons',
          body: 'Connect OBS over WebSocket v5 and every scene appears as a button. Click to cut live; rename in place.',
        },
        {
          icon: Radio,
          title: 'Always know what is on air',
          body: 'The live scene is marked on the deck and on the cockpit, so there is no guessing what viewers can see.',
        },
        {
          icon: Workflow,
          title: 'Cuts that happen by themselves',
          body: 'Rules like “chat speed above 5 and a Super Chat → switch to Hype Cam” run on your PC, with no scripts or plugins.',
        },
        {
          icon: MousePointerClick,
          title: 'Next to your chat',
          body: 'The deck shares a window with chat triage, Super Chat revenue and the scene switcher, so one screen runs the stream.',
        },
      ]}
      shots={{
        heading: 'The deck, and what it sits next to',
        blurb: 'Real captures from v1.0: the stream deck, the automation canvas and the cockpit.',
        items: [SHOTS.obsBridge, SHOTS.autoDirector, SHOTS.dashboard],
      }}
      notFor={{
        heading: 'Keep a hardware deck if…',
        intro: 'An on-screen deck is not the same thing as physical keys. Stick with hardware when:',
        items: [
          'You want tactile buttons you can press without looking, or while a game has full focus.',
          'You use your deck for things outside streaming — app launchers, smart-home controls, audio mixing.',
          'You are on macOS or Linux. streamerOS runs on Windows 10 and 11 only.',
        ],
      }}
      faq={[
        {
          q: 'Is this a replacement for an Elgato Stream Deck?',
          a: 'For switching OBS scenes, yes: every scene is an on-screen button and the live one is marked. It does not give you physical keys, and it is not a general-purpose macro pad.',
        },
        {
          q: 'Does it need an OBS plugin?',
          a: 'No. It connects to OBS Studio 28 or later through the built-in WebSocket v5 server. Nothing to install inside OBS.',
        },
        {
          q: 'How much does it cost?',
          a: 'The deck is part of streamerOS: free for 7 days with every feature, then $29 once. No hardware, no subscription.',
        },
        {
          q: 'Can scenes switch automatically?',
          a: 'Yes. The Auto-Hype Director switches scenes from chat speed and Super Chats, using trigger → logic → action rules you set up once.',
        },
      ]}
      cta={{
        heading: 'Try the software deck on your next stream.',
        body: 'Seven days, every feature, no card. Connect OBS and your scenes are buttons in under a minute.',
      }}
    />
  );
}
