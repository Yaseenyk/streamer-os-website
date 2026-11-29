import { Cpu, MessageSquare, MonitorPlay } from 'lucide-react';

// The product in one picture: chat comes in, streamerOS decides on your PC,
// OBS acts. Pulses are SVG <animate> (SMIL) — no JavaScript, server-rendered.
// Horizontal on desktop; on phones the connectors turn vertical.

const NODES = [
  {
    icon: MessageSquare,
    kicker: 'In',
    title: 'Your chat',
    body: 'YouTube, Twitch and Kick messages, Super Chats and memberships, read live.',
    tags: ['YouTube', 'Twitch', 'Kick'],
    tone: 'from-sky-400/25 to-sky-400/0 text-sky-300 border-sky-400/30',
  },
  {
    icon: Cpu,
    kicker: 'On your PC',
    title: 'streamerOS',
    body: 'Measures chat speed and mood, runs your rules, ranks moments and tallies revenue — locally, at ~1.8% CPU.',
    tags: ['Rules', 'Local AI', 'No cloud'],
    tone: 'from-cyan-400/30 to-purple-500/10 text-cyan-200 border-cyan-300/40',
    hero: true,
  },
  {
    icon: MonitorPlay,
    kicker: 'Out',
    title: 'OBS Studio',
    body: 'Scenes switch, overlays react and moments are marked for clips — without you reaching for a hotkey.',
    tags: ['Scenes', 'Overlays', 'Clips'],
    tone: 'from-purple-400/25 to-purple-400/0 text-purple-300 border-purple-400/30',
  },
];

function Connector({ delay }: { delay: string }) {
  return (
    <div aria-hidden className="flex items-center justify-center py-1 sm:px-1 sm:py-0">
      <svg viewBox="0 0 80 24" className="h-6 w-16 rotate-90 sm:h-6 sm:w-20 sm:rotate-0">
        <defs>
          <linearGradient id={`flow-${delay}`} x1="0" x2="1">
            <stop offset="0" stopColor="#22d3ee" stopOpacity="0.15" />
            <stop offset="1" stopColor="#a855f7" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <line x1="4" y1="12" x2="76" y2="12" stroke={`url(#flow-${delay})`} strokeWidth="2" strokeDasharray="4 4" />
        <path d="M70 6 L77 12 L70 18" fill="none" stroke="#a855f7" strokeOpacity="0.7" strokeWidth="2" />
        {[0, 0.6, 1.2].map((o) => (
          <circle key={o} cy="12" r="3" fill="#67e8f9">
            <animate attributeName="cx" values="4;72" dur="1.8s" begin={`${o}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="1.8s" begin={`${o}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    </div>
  );
}

export default function HowItWorksFlow() {
  return (
    <div className="flex flex-col items-stretch sm:flex-row sm:items-center">
      {NODES.map((n, i) => {
        const Icon = n.icon;
        return (
          <div key={n.title} className="contents">
            <div
              className={`relative flex-1 rounded-2xl border bg-gradient-to-b p-6 ${n.tone} ${
                n.hero ? 'shadow-[0_0_60px_-15px_rgba(34,211,238,0.55)] sm:scale-105' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-current/30 bg-black/40">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest opacity-80">{n.kicker}</p>
                  <h3 className="text-lg font-semibold text-white">{n.title}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{n.body}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {n.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {i < NODES.length - 1 && <Connector delay={`d${i}`} />}
          </div>
        );
      })}
    </div>
  );
}
