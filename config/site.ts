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
  /** Windows installer (v1.0, released 29 Nov 2026). Hosted as a GitHub Release
   *  asset on this public site repo — the app repo is private, and GitHub Pages
   *  is a poor place for a 24 MB binary that changes every version. Not
   *  code-signed yet: the download page explains SmartScreen and the checksum. */
  downloadUrl:
    'https://github.com/Yaseenyk/streamer-os-website/releases/download/v1.0.0/streamerOS_1.0.0_x64-setup.exe',
  /** Current release, shown on the download and trust pages and in JSON-LD. */
  release: {
    version: '1.0.0',
    date: '2026-11-29',
    sizeMb: 24,
    /** SHA-256 of the setup .exe and the .msi, published so a download from
     *  anywhere can be checked against this site. Update with every release. */
    sha256Exe: 'c005298025e394cb348cf25bf39f22b88564f5e2de8294a63215f31b296a61a7',
    sha256Msi: '9cd1516b24bce3acfe27a31beea0bb377eaba08598a9a558742f4cbf2bcc55d3',
    msiUrl:
      'https://github.com/Yaseenyk/streamer-os-website/releases/download/v1.0.0/streamerOS_1.0.0_x64_en-US.msi',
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
