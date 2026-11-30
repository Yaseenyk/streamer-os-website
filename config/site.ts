// Centralized site constants for the marketing site.
//
// External URLs are only ever rendered when they are non-empty — a dead link in
// the footer or a 404 checkout costs more trust than a missing link does. Fill
// one in and it appears everywhere it is used; leave it empty and it is skipped.
// Internal routes (e.g. `/download`, `/pricing`) stay inline in the components.

/** Production canonical origin. Single source of truth — import this instead
 *  of hardcoding the domain (metadata, sitemap, robots, JSON-LD all use it). */
export const SITE_URL = 'https://streamerosai.com';

export const siteConfig = {
  /** Hosted interactive demo — the real streamerOS UI running on sample data in
   *  the browser (static export of the app repo's `npm run build:demo`, no
   *  backend, nothing connected). Opens in a new tab. Empty → demo CTAs hide. */
  demoUrl: 'https://demo.streamerosai.com',
  /** Windows installer (v1.0.1, released 30 Nov 2026; v1.0.0 launched 29 Nov). Hosted as a GitHub Release
   *  asset on this public site repo — the app repo is private, and GitHub Pages
   *  is a poor place for a 24 MB binary that changes every version. Not
   *  code-signed yet: the download page explains SmartScreen and the checksum. */
  downloadUrl:
    'https://github.com/Yaseenyk/streamer-os-website/releases/download/v1.0.1/streamerOS_1.0.1_x64-setup.exe',
  /** Current release, shown on the download and trust pages and in JSON-LD. */
  release: {
    version: '1.0.1',
    date: '2026-11-30',
    sizeMb: 24,
    /** SHA-256 of the setup .exe and the .msi, published so a download from
     *  anywhere can be checked against this site. Update with every release. */
    sha256Exe: 'ba9bb670b6bbe55b1dbe4036cdc6cdf92cee3105c12dbb339964a396619a16bc',
    sha256Msi: '8227eb991b74364dca888028d14e92593751809961091ffeca82b452037a13f4',
    msiUrl:
      'https://github.com/Yaseenyk/streamer-os-website/releases/download/v1.0.1/streamerOS_1.0.1_x64_en-US.msi',
  },
  /** No checkout yet: buying goes through the contact form on `/buy`. Keys are
   *  made per PC from the Installation ID, so the buyer sends that and gets a
   *  key back by email. Set this to a real checkout URL when one exists. */
  supporterCheckoutUrl: '',
  /** One-time licence, and the optional yearly Care plan (new versions,
   *  priority support, feature requests). Change prices here only. */
  licencePrice: 29,
  carePlanPrice: 100,
  /** Socials. Every one of these was a dead link at audit on 2026-09-10 (the
   *  Discord invite returned "Unknown Invite", the GitHub org is not ours).
   *  Set each only once the account genuinely exists. */
  twitterUrl: '',
  discordUrl: '',
  githubUrl: '',
  /** Public contact address (custom domain, forwarded to the team inbox). */
  contactEmail: 'contact@streamerosai.com',
} as const;
