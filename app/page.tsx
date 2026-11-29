import type { Metadata } from 'next';
import HomeContent from './home-content';
import { SITE_URL } from '@/config/site';

// Since the v1.0 launch (29 Nov 2026) the home page is the sales page. Title and
// description lead with the buyer's terms found in keyword research (OBS
// automation, overlays, stream deck) and the one-time price. No page-level
// SoftwareApplication node: the root layout carries it; the FAQ block on the
// page emits its own FAQPage data.
const TITLE = 'streamerOS: OBS Automation, Overlays & Stream Deck for Windows — $29 Once';
const DESCRIPTION =
  'One Windows app instead of five streaming subscriptions: auto OBS scene switching, overlays and Starting Soon screens, a software stream deck, Super Chat tracking, clips and sponsors. Free 7-day trial.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
    types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'streamerOS Blog' }] },
  },
  openGraph: {
    type: 'website',
    siteName: 'streamerOS',
    locale: 'en_US',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${SITE_URL}/og-image-1200x630.png`, width: 1200, height: 630, alt: 'streamerOS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/og-image-1200x630.png`],
  },
};

export default function Home() {
  return <HomeContent />;
}
