import type { Metadata } from 'next';
import { Activity, Layers, MessagesSquare, Workflow } from 'lucide-react';
import UseCaseLayout from '@/components/UseCaseLayout';
import { SHOTS } from '@/lib/shots';

// Built 30 Nov 2026 for "read YouTube, Twitch and Kick chat in one place while
// multistreaming": ChatGPT named Multistream.gg, Streamlabs Multichat and
// Social Stream Ninja (each vendor's site read the same day — SSN free and open
// source with 100+ sources; Multistream app free, cloud restreaming $10/month;
// Streamlabs Multichat free across two platforms, more with Ultra). streamerOS
// cannot beat them on platform count or replying in chat, so the page says so
// and leads with what the merged feed DOES (v1.0.1).
export const metadata: Metadata = {
  title: 'Multistream Chat: YouTube, Twitch & Kick in One Window',
  description:
    'Read YouTube, Twitch and Kick chat in one merged feed while you multistream — with a platform icon on every line — and let the combined chat switch OBS scenes. On your PC, no account, $29 once.',
  alternates: { canonical: 'https://streamerosai.com/multistream-chat' },
};

export default function MultistreamChatPage() {
  return (
    <UseCaseLayout
      crumb={{ name: 'Multistream chat', path: '/multistream-chat' }}
      kicker="Multistream chat · YouTube · Twitch · Kick"
      title="Every chat in one window — and it runs your stream."
      intro="Connect YouTube, Twitch and Kick at the same time and read them as one feed, with a platform icon on every line. Then let the combined chat do the work: scenes switch when the whole audience gets loud, Super Chats are totalled, the mood is read, and every message is archived on your PC."
      problem={{
        heading: 'Three platforms, three chat windows',
        paragraphs: [
          'Multistreaming grows your reach and splits your attention. YouTube chat in one tab, Twitch in another, Kick on your phone — and the viewer who asked a question on the platform you were not looking at never gets an answer.',
          'A merged chat window fixes the reading. Most of them stop there. Your automations still only see one platform, so a hype moment that is spread across three chats never crosses the threshold on any single one.',
          'streamerOS merges the chat and treats your audience as one: chat speed, mood and Super Chats are counted across every connected platform, so the rules you set react to everyone who is watching.',
        ],
      }}
      cards={[
        { icon: MessagesSquare, title: 'One merged feed', body: 'YouTube, Twitch and Kick in Chat Triage, each line marked with its platform, with All / YouTube / Twitch / Kick filters.' },
        { icon: Activity, title: 'Combined chat speed', body: 'Messages per second are summed across platforms, so "chat above 5 msg/s → hype scene" fires on your whole audience.' },
        { icon: Workflow, title: 'Disconnect one, keep the rest', body: 'Each platform has its own connection. Drop or reconnect Kick without touching YouTube and Twitch.' },
        { icon: Layers, title: 'Everything stays on your PC', body: 'No account, no login, nothing relayed through a cloud server. Chat is archived locally with the platform it came from.' },
      ]}
      shots={{
        heading: 'The merged feed and what it drives',
        blurb: 'Real captures from v1.0.1: the cockpit, the automation canvas and the Go Live panel.',
        items: [SHOTS.dashboard, SHOTS.autoDirector, SHOTS.chatTriage, SHOTS.sentiment],
      }}
      notFor={{
        heading: 'Pick a dedicated multichat tool if…',
        intro: 'Good free multichat tools exist, and for some streamers they are the better fit:',
        items: [
          'You stream to TikTok, Facebook, Instagram or more than three platforms — Social Stream Ninja (free, open source) and Multistream support far more sources.',
          'You want to reply to every platform from one box, or relay messages between chats — streamerOS reads chat; it does not post.',
          'You need restreaming itself (one OBS output to many platforms) — that is a cloud service such as Multistream Cloud; streamerOS reads chat from the platforms you already stream to.',
          'You stream from macOS or Linux — streamerOS is Windows 10 and 11 only.',
        ],
      }}
      faq={[
        { q: 'Can I read YouTube, Twitch and Kick chat at the same time?', a: 'Yes. Since v1.0.1 you connect each from its tab in Go Live and all three stay connected. Chat Triage shows one merged feed with a platform icon on every line.' },
        { q: 'Do I need to log in to Twitch, YouTube or Kick?', a: 'No. YouTube chat is read from your stream link with no Google account or API key, Twitch joins anonymously and read-only, and Kick uses a short-lived guest token. Nothing is stored.' },
        { q: 'Does streamerOS restream to multiple platforms?', a: 'No. It reads chat from the platforms you are already live on. Use your restreaming service or OBS outputs to go live; streamerOS merges and acts on the chat.' },
        { q: 'Do automations count chat from every platform?', a: 'Yes. Chat speed is summed across connected platforms, so Auto-Hype Director rules, overlays and the post-stream report see your whole audience.' },
        { q: 'How much does it cost?', a: 'Free for 7 days with every feature, then $29 once. It is a free update for every v1.0 licence.' },
      ]}
      cta={{
        heading: 'Merge your chats on your next multistream.',
        body: 'Seven days, every feature, no card. Connect YouTube, Twitch and Kick and watch them land in one feed.',
      }}
    />
  );
}
