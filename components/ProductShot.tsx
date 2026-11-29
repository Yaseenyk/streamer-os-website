import { versioned } from '@/lib/assetVersion';

export interface ShotSource {
  /** Path under /public, e.g. "/screenshots/dashboard.webp" */
  src: string;
  width: number;
  height: number;
}

/** A labelled marker pinned to a point on the screenshot (percent of width/height). */
export interface Callout {
  x: number;
  y: number;
  label: string;
  /** Which side of the marker the label sits on. Defaults to right. */
  side?: 'left' | 'right';
}

export interface Shot extends ShotSource {
  /** The screen's name in the app, shown in the window title bar and leading the alt text. */
  name?: string;
  /** What is actually on screen. Not the product pitch. */
  alt: string;
  /** Short line under the image. */
  caption: string;
  /** Default callouts for this screen; a page can pass its own instead. */
  callouts?: Callout[];
  /**
   * A tighter crop for phones. A 1600px-wide app window scaled to a 390px
   * screen is legible as "an app" and nothing more — no label, no number, no
   * chat line survives. This is the one region of that view worth showing
   * small, cropped so the app's own text lands near its original size.
   */
  mobile?: ShotSource;
}

/** Alt text that names the screen first: "streamerOS Live Cockpit — …". */
export function shotAlt(shot: Shot): string {
  if (!shot.name) return shot.alt;
  return `streamerOS ${shot.name} — ${shot.alt}`;
}

/**
 * A real product capture, presented as an app window: gradient border with a
 * soft glow, a title bar naming the screen, optional labelled callouts pinned
 * to what matters, and the caption as a pill underneath.
 *
 * Uses <picture> rather than two toggled <img> elements so exactly one file is
 * fetched. Space is reserved per breakpoint via aspect-ratio custom
 * properties, so neither layout shifts while loading. Callouts are desktop
 * only — at phone width they would cover the very thing they label.
 */
export function ProductShot({
  shot,
  caption = true,
  priority = false,
  sizes = '(max-width: 1024px) 100vw, 1024px',
  className = '',
  rounded = 'rounded-xl',
  callouts,
  chrome = true,
}: {
  shot: Shot;
  caption?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  rounded?: string;
  /** Overrides `shot.callouts`. Pass `[]` to hide them. */
  callouts?: Callout[];
  /** The window title bar. Off for very small panel crops. */
  chrome?: boolean;
}) {
  const m = shot.mobile;
  const marks = callouts ?? shot.callouts ?? [];
  const style = {
    '--shot-ar': `${shot.width} / ${shot.height}`,
    '--shot-ar-m': m ? `${m.width} / ${m.height}` : `${shot.width} / ${shot.height}`,
  } as React.CSSProperties;

  return (
    <figure className={`group/shot relative ${className}`}>
      {/* Gradient border: a 1px padding box over a cyan→violet gradient. */}
      <div
        className={`relative bg-gradient-to-br from-cyan-400/50 via-white/10 to-purple-500/50 p-px shadow-[0_30px_80px_-30px_rgba(34,211,238,0.45),0_0_0_1px_rgba(255,255,255,0.02)] transition-shadow duration-500 group-hover/shot:shadow-[0_30px_90px_-25px_rgba(168,85,247,0.5)] ${rounded}`}
      >
        <div className={`overflow-hidden bg-[#07090d] ${rounded}`}>
          {chrome && (
            <div className="flex h-8 items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" aria-hidden />
              <span className="ml-2 truncate font-mono text-[11px] tracking-wide text-zinc-400">
                streamerOS{shot.name ? <span className="text-zinc-500"> · </span> : null}
                {shot.name ? <span className="text-zinc-200">{shot.name}</span> : null}
              </span>
            </div>
          )}
          <div style={style} className="relative [aspect-ratio:var(--shot-ar-m)] sm:[aspect-ratio:var(--shot-ar)]">
            <picture>
              {m ? <source media="(max-width: 639px)" srcSet={versioned(m.src)} width={m.width} height={m.height} /> : null}
              <img
                src={versioned(shot.src)}
                alt={shotAlt(shot)}
                width={shot.width}
                height={shot.height}
                sizes={sizes}
                loading={priority ? 'eager' : 'lazy'}
                decoding={priority ? 'sync' : 'async'}
                fetchPriority={priority ? 'high' : undefined}
                className="block h-full w-full object-cover object-top"
              />
            </picture>
            {/* Soft top sheen so the capture reads as glass, not a flat paste. */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-transparent" />
          </div>
        </div>
      </div>

      {marks.length > 0 && (
        <div aria-hidden className="pointer-events-none absolute inset-x-px bottom-px hidden sm:block" style={{ top: chrome ? 33 : 1 }}>
          {marks.map((c) => (
            <div key={c.label} className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
              <span className="absolute -left-2 -top-2 h-4 w-4 animate-ping rounded-full bg-cyan-400/40" />
              <span className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 rounded-full border-2 border-[#05070A] bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
              <span
                className={`absolute top-0 flex -translate-y-1/2 items-center ${c.side === 'left' ? 'right-2 flex-row-reverse' : 'left-2'}`}
              >
                <span className="h-px w-5 bg-gradient-to-r from-cyan-300/80 to-cyan-300/20" />
                <span className="whitespace-nowrap rounded-full border border-cyan-300/30 bg-[#05070A]/85 px-2.5 py-1 text-[11px] font-semibold text-cyan-100 shadow-[0_6px_24px_-6px_rgba(34,211,238,0.6)] backdrop-blur-md">
                  {c.label}
                </span>
              </span>
            </div>
          ))}
        </div>
      )}

      {caption ? (
        <figcaption className="mt-4 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400" aria-hidden />
            {shot.caption}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
