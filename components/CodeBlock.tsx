'use client';

import { useRef, useState, type ReactNode } from 'react';

// A code box in a blog post with a Copy button. Readers tapped these boxes again and again to copy the code
// (dead taps in Pulse, 2 Dec 2026), so the button copies the whole block in one tap.
export default function CodeBlock({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState<'' | 'ok' | 'fail'>('');
  const copy = async () => {
    const text = ref.current?.innerText ?? '';
    try {
      await navigator.clipboard.writeText(text);
      setCopied('ok');
    } catch {
      // Older browsers: select the text so a long-press copy works.
      const r = document.createRange();
      if (ref.current) { r.selectNodeContents(ref.current); const s = window.getSelection(); s?.removeAllRanges(); s?.addRange(r); }
      setCopied('fail');
    }
    window.setTimeout(() => setCopied(''), 1800);
  };
  return (
    <div className="relative mt-6">
      <pre ref={ref} className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/60 p-4 pr-20 font-mono text-xs leading-relaxed text-slate-300">
        {children}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy this code"
        className="absolute right-2 top-2 rounded-md border border-white/15 bg-slate-900/90 px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
      >
        {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Selected' : 'Copy'}
      </button>
      <span className="sr-only" aria-live="polite">{copied === 'ok' ? 'Code copied' : ''}</span>
    </div>
  );
}
