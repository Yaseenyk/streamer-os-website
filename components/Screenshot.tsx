import { existsSync } from 'node:fs';
import path from 'node:path';
import { ProductShot, type Shot } from '@/components/ProductShot';
import { SHOTS } from '@/lib/shots';

/**
 * A product screenshot that appears the moment the file exists, in the same
 * framed app-window presentation as everywhere else on the site.
 *
 * The page passes a path; if that file is registered in lib/shots.ts, its
 * screen name, true dimensions and callouts come from there, so feature pages
 * pick up a recapture without edits. The page's own alt and caption still win,
 * since they describe the screen in that page's context.
 *
 * Server component: it reads the filesystem, so it must not be imported into
 * anything marked 'use client'.
 */
export function Screenshot({
  src,
  alt,
  caption,
  priority = false,
  width = 1600,
  height = 900,
}: {
  /** Path under /public, e.g. "/screenshots/dashboard.webp" */
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}) {
  if (!existsSync(path.join(process.cwd(), 'public', src))) return null;

  const known = Object.values(SHOTS).find((s) => s.src === src) as Shot | undefined;
  const shot: Shot = {
    ...(known ?? { src, width, height }),
    alt,
    caption: caption ?? known?.caption ?? '',
  };

  return (
    <div className="mx-auto mt-12 w-full max-w-5xl px-6">
      <ProductShot shot={shot} caption={Boolean(shot.caption)} priority={priority} rounded="rounded-2xl" />
    </div>
  );
}
