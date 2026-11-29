import type { Shot } from '@/components/ProductShot';

// Every real capture of the app, described once. Alt text says what is on the
// screen — a screen reader should get the same information a sighted visitor
// does, not the marketing line that happens to sit next to it.
//
// Main shots recaptured from v1.0 (29 Nov 2026) in demo mode; see
// public/screenshots/README.md for how to retake them.
//
// Slots whose file does not exist yet are safe in <Screenshot> and
// <ScreenshotStrip> (both check the file at build time and skip it). They are
// NOT safe in a bare <ProductShot>, which renders the <img> regardless — only
// hand a ProductShot a shot whose PNG is already in public/screenshots/.
export const SHOTS = {
  dashboard: {
    src: '/screenshots/dashboard.webp',
    width: 1600,
    height: 1000,
    alt: 'The streamerOS cockpit during a live stream: chat triage with Super Chats and a membership milestone, stream revenue, engagement prompts, top chatters, the Sentiment Horizon dial, the AI Producer and the OBS scene switcher',
    caption: 'The cockpit, mid-stream',
  },
  autoDirector: {
    src: '/screenshots/auto-director.webp',
    width: 1600,
    height: 1000,
    alt: 'The Auto-Hype Director node canvas: a chat velocity trigger above 5 connected through an AND gate to an action that switches OBS to the Hype Cam scene',
    caption: 'Trigger, logic, action — no scripting',
  },
  viralMoments: {
    src: '/screenshots/viral-moments.webp',
    width: 1600,
    height: 685,
    alt: 'The streamerOS velocity monitor charting live chat messages per second against the stream baseline, with the heat ratio called out',
    caption: 'A hype spike, measured live',
    mobile: { src: '/screenshots/viral-moments-m.webp', width: 880, height: 730 },
  },
  obsBridge: {
    src: '/screenshots/obs-bridge.webp',
    width: 1600,
    height: 413,
    alt: 'The streamerOS OBS Bridge connected to OBS at 1.8% CPU next to the game, with five scenes synced into a stream deck and Just Chatting marked live',
    caption: 'Connected over WebSocket v5',
  },
  clipLibrary: {
    src: '/screenshots/clip-library.webp',
    width: 1600,
    height: 467,
    alt: 'The streamerOS Clip Library listing local recordings ranked by hype score, each with chat speed and event counts',
    caption: 'Ranked by what chat actually did',
  },
  sponsorCrm: {
    src: '/screenshots/sponsor-crm.webp',
    width: 1600,
    height: 1000,
    alt: 'The streamerOS sponsor pipeline with leads across prospect, contacted, negotiating and won, and a running open-pipeline total',
    caption: 'Every deal, every stage',
  },
  chatArchive: {
    src: '/screenshots/chat-archive.webp',
    width: 1600,
    height: 1000,
    alt: 'The streamerOS Chat Archive with saved streams on the left and a past stream’s chat open, filterable by viewers, members and Super Chats, with export',
    caption: 'Your chat history, on your disk',
  },
  aura: {
    src: '/screenshots/aura.webp',
    width: 1600,
    height: 1000,
    alt: 'The Aura Studio templates board: name lower thirds, a Starting Soon screen, a subscriber goal bar, a like-and-subscribe reminder and a webcam frame, each ready to send to OBS',
    caption: 'Overlays and scenes, ready for OBS',
  },

  // Panel-level detail — the individual widgets, cropped out of the cockpit.
  chatTriage: {
    src: '/screenshots/panel-chat-triage.webp',
    width: 760,
    height: 1032,
    alt: 'The Chat Triage panel with 180 messages tagged across viewers, members and Super Chats, including a highlighted Super Chat and a membership milestone',
    caption: 'Chat, tagged as it lands',
  },
  sentiment: {
    src: '/screenshots/panel-sentiment.webp',
    width: 900,
    height: 304,
    alt: 'The Sentiment Horizon panel reading INSANE at 0.59 with a live coloured waveform of recent chat sentiment',
    caption: 'The mood of the room, live',
  },
  revenue: {
    src: '/screenshots/panel-revenue.webp',
    width: 900,
    height: 363,
    alt: 'The Stream Revenue panel totalling ten Super Chats for the stream with a currency selector',
    caption: 'Super Chats, tallied live',
  },
  topChatters: {
    src: '/screenshots/panel-top-chatters.webp',
    width: 900,
    height: 283,
    alt: 'The Top Chatters panel ranking the two most active viewers by message count alongside a unique chatter total',
    caption: 'Who is actually talking',
  },
  sceneSwitcher: {
    src: '/screenshots/panel-scene-switcher.webp',
    width: 900,
    height: 205,
    alt: 'The OBS Scene Switcher panel listing five scenes with the live scene highlighted',
    caption: 'Scenes, one click away',
  },
  obsConnection: {
    src: '/screenshots/panel-obs-connection.webp',
    width: 700,
    height: 258,
    alt: 'The OBS Connection card showing a connected instance running Cyberpunk2077 at about 1.8% CPU in the developer’s benchmark with five scenes synced',
    caption: '1.8% CPU in the developer’s benchmark',
  },
  streamDeck: {
    src: '/screenshots/panel-stream-deck.webp',
    width: 1100,
    height: 293,
    alt: 'The streamerOS stream deck with five OBS scenes as buttons and the live scene marked',
    caption: 'Your scenes as a deck',
    mobile: { src: '/screenshots/stream-deck-m.webp', width: 880, height: 326 },
  },
  velocityStats: {
    src: '/screenshots/panel-velocity-stats.webp',
    width: 1400,
    height: 478,
    alt: 'The velocity monitor showing messages per second, the stream baseline and the resulting heat ratio above a live chart of chat traffic',
    caption: 'Messages per second against your baseline',
    mobile: { src: '/screenshots/viral-moments-m.webp', width: 880, height: 730 },
  },

  // ---------------------------------------------------------------------------
  // Slots waiting for a capture (2026-09-11). The PNG does not exist yet, so the
  // width/height below are placeholders — set them to the real pixel size of
  // the file when it lands, or the frame reserves the wrong aspect ratio. The
  // shot list and how to stage each screen is in
  // docs/session-logs/2026-09-11.md.
  // ---------------------------------------------------------------------------
  revenueInr: {
    src: '/screenshots/panel-revenue-inr.webp',
    width: 900,
    height: 363,
    alt: 'The Stream Revenue panel totalling a stream of Super Chats in rupees, with the per-currency breakdown underneath',
    caption: 'Every Super Chat, totalled in ₹',
  },
  chatArchiveSession: {
    src: '/screenshots/chat-archive-session.webp',
    width: 1600,
    height: 900,
    alt: 'The Chat Archive with a labelled past stream open, a search filtering its messages and the export button in view',
    caption: 'Search, label, export',
  },
  aiSidekick: {
    src: '/screenshots/ai-sidekick.webp',
    width: 1600,
    height: 900,
    alt: 'The streamerOS AI Sidekick chat panel answering a question about the current stream using live stats',
    caption: 'An assistant that knows your stream',
  },
  aiAction: {
    src: '/screenshots/panel-ai-action.webp',
    width: 900,
    height: 600,
    alt: 'The AI Sidekick confirming it switched the OBS scene after being asked in plain language, with the action result shown',
    caption: 'Ask, and it acts',
  },
  hinglishChat: {
    src: '/screenshots/panel-hinglish-chat.webp',
    width: 900,
    height: 600,
    alt: 'Chat Triage full of Hinglish messages, with Sentiment Horizon reading the mood of the room as positive',
    caption: 'Hinglish chat with the mood reading',
  },
  creatorMemory: {
    src: '/screenshots/panel-creator-memory.webp',
    width: 900,
    height: 600,
    alt: 'The AI Sidekick recalling a fact the streamer asked it to remember in an earlier session',
    caption: 'It remembers your channel',
  },
  viralEngine: {
    src: '/screenshots/viral-engine.webp',
    width: 1600,
    height: 900,
    alt: 'The Viral Engine showing three AI-written YouTube title suggestions and a hashtag cloud generated from the live game and chat',
    caption: 'Titles and hashtags from your own chat',
  },
  thumbnailLab: {
    src: '/screenshots/panel-thumbnail-lab.webp',
    width: 900,
    height: 600,
    alt: 'The Thumbnail Lab panel with a three-point thumbnail strategy: subject placement, colour palette and a bold text hook',
    caption: 'A thumbnail plan, not a guess',
  },
  auraScene: {
    src: '/screenshots/aura-scene.webp',
    width: 1600,
    height: 900,
    alt: 'The Aura Scene editor with text, image and video layers arranged on a 1920 by 1080 transparent canvas',
    caption: 'Build the overlay in the app',
  },
  shortsFactory: {
    src: '/screenshots/shorts-factory.webp',
    width: 1600,
    height: 900,
    alt: 'The Shorts Factory workspace with a VOD loaded, a hype marker on the timeline and a 9:16 crop preview',
    caption: 'From a 16:9 VOD to a 9:16 short',
  },
  brandGuard: {
    src: '/screenshots/brand-guard.webp',
    width: 1600,
    height: 900,
    alt: 'Brand Guard listening to the microphone with a list of banned sponsor terms and an alert showing the matched word in context',
    caption: 'A warning before the sponsor hears it',
  },
  mediaKit: {
    src: '/screenshots/media-kit.webp',
    width: 1600,
    height: 900,
    alt: 'The Media Kit Generator preview of a sponsor PDF with reach, watch-time and top-stream figures',
    caption: 'A sponsor deck from your own numbers',
  },
} as const satisfies Record<string, Shot>;
