/**
 * Post-build: write redirect stubs for retired blog URLs.
 *
 * Thirteen posts were written for people who already had streamerOS - every
 * slug contained the product name, so the only way to search for one was to
 * know the product first. Consolidating them into fewer pages written for the
 * query people actually type means the old URLs must go somewhere rather than
 * 404 for anyone who bookmarked or linked them.
 *
 * GitHub Pages cannot issue a 301, so each stub is rel=canonical plus a
 * meta-refresh - the strongest soft redirect available here. Stubs are kept out
 * of the sitemap deliberately.
 */
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const OUT = path.join(process.cwd(), 'out');
const SITE = 'https://streamerosai.com';

/** old slug -> the post that replaced it */
export const BLOG_REDIRECTS = {
  'autodiscover-and-connect-obs-in-streameros-windows-guide': 'obs-websocket-setup-guide',
  'connect-streameros-to-obs-over-websocket-v5-windows': 'obs-websocket-setup-guide',
  'control-obs-studio-from-streameros-with-obs-websocket-v5': 'obs-websocket-setup-guide',
  'automate-obs-studio-for-twitch-with-streameros-no-plugins': 'auto-switch-obs-scenes-guide',
  'how-to-auto-switch-obs-scenes-on-twitch-with-streameros': 'auto-switch-obs-scenes-guide',
  'switch-obs-scenes-from-streameros-no-alt-tab-needed': 'auto-switch-obs-scenes-guide',
  'run-obs-scene-automation-on-a-lowend-streaming-pc-streameros': 'obs-high-cpu-usage-busy-chat-companion-apps',
  'set-up-ollama-on-windows-for-streameros-local-ai-fast-guide': 'run-ollama-on-windows-guide',
  'fixing-the-ollama-offline-banner': 'run-ollama-on-windows-guide',
  'how-to-auto-clip-twitch-highlights-locally-with-streameros': 'auto-clip-twitch-highlights',
  'configure-streameros-workspace-exports-and-vod-folders': 'streaming-workspace-folder-setup',
  'setting-up-your-live-cockpit': 'streaming-workspace-folder-setup',
  'install-streameros-on-windows-and-go-live-ready-in-minutes': 'streaming-workspace-folder-setup',
  // 2026-10-22: Search Console had these as "crawled, not indexed" - each
  // overlapped an indexed post, so the unique parts were folded into it.
  // Sources are kept in content/blog-archive/.
  'how-to-stream-on-a-low-end-pc': 'best-obs-settings-for-low-cpu-streaming',
  'how-to-optimize-obs-performance': 'obs-encoding-overloaded-fix',
  'control-obs-scenes-without-alt-tabbing': 'obs-websocket-setup-guide',
  'local-ai-stream-assistant-with-ollama': 'run-ollama-on-windows-guide',
  'never-miss-a-clip-worthy-moment': 'auto-clip-twitch-highlights',
  'serialization-adapter-payload-reduction': 'obs-high-cpu-usage-busy-chat-companion-apps',
  'understanding-stream-telemetry': 'what-is-chat-velocity',
  'how-to-get-your-first-twitch-sponsorship': 'sponsors-for-small-streamers',
  // 2026-10-23: competed with the guide for the same query; merged into it.
  'auto-switch-obs-scenes-from-chat-activity-no-scripts': 'auto-switch-obs-scenes-guide',
  // 2026-11-16 (AdSense low-value review): the explainer was folded into the
  // post it overlapped, which gained its four tests and the cloud trade-offs.
  // Source kept in content/blog-archive/.
  'the-rise-of-zero-cloud-stream-tools': 'what-stream-tools-send-to-the-cloud',
  // 2026-11-30 blog audit (prune + fix pass): AI-pipeline posts that described
  // features inaccurately or duplicated a stronger post. Unique material was
  // folded into the target; sources kept in content/blog-archive/.
  'find-best-clips-in-your-vods-automatically': 'auto-clip-twitch-highlights',
  'keep-obs-cpu-low-while-streaming-with-local-automation': 'best-obs-settings-for-low-cpu-streaming',
  'local-obs-automation-beats-cloud-for-latency-and-privacy': 'what-stream-tools-send-to-the-cloud',
  'obs-dropping-frames-with-good-internet-real-fixes': 'obs-dropped-frames-find-the-cpu-hog',
  'turn-twitch-vods-into-shorts-and-tiktoks': 'how-to-make-youtube-shorts-from-a-live-stream',
  'optimizing-desktop-ipc-obs-websocket-latency': 'auto-switch-obs-scenes-guide',
  'obs-automation-on-a-low-end-pc': 'obs-high-cpu-usage-busy-chat-companion-apps',
  'ai-co-host-for-streaming-the-setup-that-works': 'ai-tools-for-streamers-the-setup-that-works',
  'companies-that-sponsor-small-streamers-list-method': 'sponsors-for-small-streamers',
};

/**
 * Non-blog redirects: old path -> live path (no leading slash).
 * - docs/auto-hype and docs/performance were real pages once (deleted from
 *   git history) and Bing still reports them as 4xx; the live equivalents are
 *   the feature pages.
 * - the three emote glossary entries were merged into one deeper entry.
 */
export const PAGE_REDIRECTS = {
  'docs/auto-hype': 'features/auto-hype',
  'docs/performance': 'features/performance',
  'glossary/kekw': 'glossary/twitch-emotes',
  'glossary/poggers': 'glossary/twitch-emotes',
  'glossary/sadge': 'glossary/twitch-emotes',
  // 2026-11-30 blog audit: retired posts whose best replacement is a how-to
  // guide or a landing page rather than another post.
  'blog/how-to-build-a-handsfree-obs-workflow-for-youtube-live': 'docs/auto-switch-obs-scenes-on-chat-hype',
  'blog/make-obs-overlays-react-to-chat-hype-automatically': 'obs-overlays',
  'blog/popout-chat-masterclass': 'docs/connect-youtube-live-chat',
  'blog/reactive-stream-overlays-that-react-to-hype': 'obs-overlays',
  'blog/under-the-hood-node-animations': 'obs-overlays',
};

const ALL = [
  ...Object.entries(BLOG_REDIRECTS).map(([from, to]) => [`blog/${from}`, `blog/${to}`]),
  ...Object.entries(PAGE_REDIRECTS),
];

let written = 0;
for (const [from, to] of ALL) {
  const target = `${SITE}/${to}`;
  if (!existsSync(path.join(OUT, `${to}.html`))) {
    throw new Error(`redirect target missing from ./out: ${from} -> ${to}`);
  }

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${target}">
<noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
<script>var t="${target}";location.replace(t+(location.search||"")+(location.hash||""))</script>
</head><body>This page moved to <a href="${target}">${target}</a>.</body></html>
`;

  // Both URL shapes, since the export serves /blog/x and /blog/x/.
  mkdirSync(path.dirname(path.join(OUT, `${from}.html`)), { recursive: true });
  writeFileSync(path.join(OUT, `${from}.html`), html);
  mkdirSync(path.join(OUT, from), { recursive: true });
  writeFileSync(path.join(OUT, from, 'index.html'), html);
  written += 1;
}

console.log(`redirects: ${written} stubs written`);
