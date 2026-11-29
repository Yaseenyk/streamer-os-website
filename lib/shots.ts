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
    name: 'Live Cockpit',
    callouts: [{ x: 22, y: 46, label: 'Chat sorted: viewers, members, Super Chats', side: 'right' }, { x: 43, y: 18.5, label: 'Super Chats tallied live', side: 'right' }, { x: 72.5, y: 31, label: 'Chat mood, read on your PC', side: 'left' }, { x: 70, y: 90, label: 'One-click OBS scenes', side: 'left' }],
    src: '/screenshots/dashboard.webp',
    width: 1600,
    height: 1000,
    alt: 'The streamerOS cockpit during a live stream: chat triage with Super Chats and a membership milestone, stream revenue, engagement prompts, top chatters, the Sentiment Horizon dial, the AI Producer and the OBS scene switcher',
    caption: 'The cockpit, mid-stream',
  },
  autoDirector: {
    name: 'Auto-Hype Director',
    callouts: [{ x: 65, y: 27, label: 'Trigger: chat speed above 5', side: 'right' }, { x: 60, y: 56, label: 'Logic: AND', side: 'right' }, { x: 65, y: 83, label: 'Action: cut to Hype Cam', side: 'right' }],
    src: '/screenshots/auto-director.webp',
    width: 1600,
    height: 1000,
    alt: 'The Auto-Hype Director node canvas: a chat velocity trigger above 5 connected through an AND gate to an action that switches OBS to the Hype Cam scene',
    caption: 'Trigger, logic, action — no scripting',
  },
  viralMoments: {
    name: 'Viral Moments',
    src: '/screenshots/viral-moments.webp',
    width: 1600,
    height: 685,
    alt: 'The streamerOS velocity monitor charting live chat messages per second against the stream baseline, with the heat ratio called out',
    caption: 'A hype spike, measured live',
    mobile: { src: '/screenshots/viral-moments-m.webp', width: 880, height: 730 },
  },
  obsBridge: {
    name: 'OBS Bridge',
    callouts: [{ x: 63, y: 50, label: 'Live scene marked', side: 'right' }],
    src: '/screenshots/obs-bridge.webp',
    width: 1600,
    height: 413,
    alt: 'The streamerOS OBS Bridge connected to OBS at 1.8% CPU next to the game, with five scenes synced into a stream deck and Just Chatting marked live',
    caption: 'Connected over WebSocket v5',
  },
  clipLibrary: {
    name: 'Clip Library',
    callouts: [{ x: 10, y: 35, label: 'Ranked by hype score', side: 'right' }],
    src: '/screenshots/clip-library.webp',
    width: 1600,
    height: 467,
    alt: 'The streamerOS Clip Library listing local recordings ranked by hype score, each with chat speed and event counts',
    caption: 'Ranked by what chat actually did',
  },
  sponsorCrm: {
    name: 'Sponsor Connector',
    callouts: [{ x: 22, y: 25, label: 'Deals by stage', side: 'right' }, { x: 86, y: 11.5, label: 'Open pipeline total', side: 'left' }],
    src: '/screenshots/sponsor-crm.webp',
    width: 1600,
    height: 1000,
    alt: 'The streamerOS sponsor pipeline with leads across prospect, contacted, negotiating and won, and a running open-pipeline total',
    caption: 'Every deal, every stage',
  },
  chatArchive: {
    name: 'Chat Archive',
    callouts: [{ x: 22, y: 20, label: 'Every stream saved locally', side: 'right' }, { x: 91, y: 25, label: 'Search, filter, export', side: 'left' }],
    src: '/screenshots/chat-archive.webp',
    width: 1600,
    height: 1000,
    alt: 'The streamerOS Chat Archive with saved streams on the left and a past stream’s chat open, filterable by viewers, members and Super Chats, with export',
    caption: 'Your chat history, on your disk',
  },
  aura: {
    name: 'Aura Studio',
    callouts: [{ x: 52, y: 44, label: 'Starting Soon screens', side: 'right' }, { x: 84, y: 31, label: 'Subscriber goal bar', side: 'left' }],
    src: '/screenshots/aura.webp',
    width: 1600,
    height: 1000,
    alt: 'The Aura Studio templates board: name lower thirds, a Starting Soon screen, a subscriber goal bar, a like-and-subscribe reminder and a webcam frame, each ready to send to OBS',
    caption: 'Overlays and scenes, ready for OBS',
  },

  // Panel-level detail — the individual widgets, cropped out of the cockpit.
  chatTriage: {
    name: 'Chat Triage',
    src: '/screenshots/panel-chat-triage.webp',
    width: 481,
    height: 831,
    alt: 'The Chat Triage panel sorting live chat into viewers, members and Super Chats, with a highlighted Super Chat and a one-year membership milestone',
    caption: 'Chat, tagged as it lands',
  },
  sentiment: {
    name: 'Sentiment Horizon',
    src: '/screenshots/panel-sentiment.webp',
    width: 481,
    height: 281,
    alt: 'The Sentiment Horizon dial reading POSITIVE at +0.16 from the last ten chat messages, with the AI check time underneath',
    caption: 'The mood of the room, live',
  },
  revenue: {
    name: 'Stream Revenue',
    src: '/screenshots/panel-revenue.webp',
    width: 481,
    height: 139,
    alt: 'The Stream Revenue panel totalling three Super Chats for the stream in US dollars, with a currency selector',
    caption: 'Super Chats, tallied live',
  },
  topChatters: {
    name: 'Top Chatters',
    src: '/screenshots/panel-top-chatters.webp',
    width: 481,
    height: 253,
    alt: 'The Top Chatters panel ranking the seven most active viewers by message count',
    caption: 'Who is actually talking',
  },
  sceneSwitcher: {
    name: 'OBS Scene Switcher',
    src: '/screenshots/panel-scene-switcher.webp',
    width: 481,
    height: 429,
    alt: 'The OBS Scene Switcher panel with five scenes and Just Chatting marked live',
    caption: 'Scenes, one click away',
  },
  obsConnection: {
    name: 'OBS Connection',
    src: '/screenshots/panel-obs-connection.webp',
    width: 321,
    height: 152,
    alt: 'The OBS Connection card showing a connected instance next to Cyberpunk2077 at 1.8% CPU in the developer’s benchmark, with five scenes synced',
    caption: '1.8% CPU in the developer’s benchmark',
  },
  streamDeck: {
    name: 'Stream Deck',
    src: '/screenshots/panel-stream-deck.webp',
    width: 1137,
    height: 320,
    alt: 'The streamerOS stream deck with five OBS scenes as buttons and Just Chatting marked live',
    caption: 'Your scenes as a deck',
  },
  velocityStats: {
    name: 'Viral Moments',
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
