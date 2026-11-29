// Screenshots keep stable filenames (lib/shots.ts, feature pages), so browsers
// and the CDN keep serving old copies after a recapture. Every <img> appends
// this version; bump it whenever files in public/screenshots are replaced.
export const SHOT_VERSION = '20261129';

export function versioned(src: string): string {
  return src.includes('?') ? src : `${src}?v=${SHOT_VERSION}`;
}
