'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { Rocket } from 'lucide-react';
import DeferredWidgets from '@/components/DeferredWidgets';

// Shared interactive base for clickable buttons: explicit pointer + keyboard focus ring.
const INTERACTIVE =
  'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A]';

interface PreRegisterContextValue {
  open: () => void;
}

const PreRegisterContext = createContext<PreRegisterContextValue | null>(null);

export function usePreRegister(): PreRegisterContextValue {
  const ctx = useContext(PreRegisterContext);
  if (!ctx) {
    throw new Error('usePreRegister must be used within a <PreRegisterProvider>');
  }
  return ctx;
}

/**
 * Owns the centralized `isPreRegisterOpen` visibility state and renders the single,
 * app-wide controlled modal (loaded with the other deferred widgets). Exposes `open()` via context so any CTA
 * across the (mostly server-rendered) pages can flip the state to true.
 */
export function PreRegisterProvider({ children }: { children: ReactNode }) {
  const [isPreRegisterOpen, setIsPreRegisterOpen] = useState(false);
  const open = useCallback(() => setIsPreRegisterOpen(true), []);
  const close = useCallback(() => setIsPreRegisterOpen(false), []);

  return (
    <PreRegisterContext.Provider value={{ open }}>
      {children}
      <DeferredWidgets isOpen={isPreRegisterOpen} onClose={close} />
    </PreRegisterContext.Provider>
  );
}

/**
 * Primary CTA. Pre-launch it opened the pre-registration modal; since the
 * v1.0 launch (29 Nov 2026) it goes to `/download`, so every existing call site
 * across the server-rendered pages became a download button in one place. The
 * name is kept so those call sites need no edits. Pass `className` to match
 * each site CTA.
 */
export function PreRegisterButton({
  className = '',
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Link href="/download" className={`${INTERACTIVE} ${className}`}>
      {children ?? 'Download free trial'}
    </Link>
  );
}

/** Subtle availability micro-badge, placed near CTAs. */
export function LaunchBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 ${className}`}
    >
      <Rocket className="h-3.5 w-3.5 text-cyan-400" aria-hidden />
      Available now · Windows 10 &amp; 11
    </span>
  );
}

