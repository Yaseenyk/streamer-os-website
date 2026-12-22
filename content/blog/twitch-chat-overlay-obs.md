---
title: "Transparent Twitch Chat Overlay for OBS (Free, No Plugin)"
description: "Get a transparent Twitch chat overlay in OBS: add a Browser Source with a chat widget URL, which draws no background. Or use the popout URL for a quick dark one. Plus fixes for a black box."
date: "2026-10-30"
updated: "2026-12-23"
author: "Yaseen Khatib"
tags: ["Guides", "OBS Studio", "Twitch"]
---

**For a transparent Twitch chat overlay in OBS, add a Browser Source and paste a
chat widget URL from an overlay service such as StreamElements, Streamlabs or
KapChat.** A widget draws nothing behind the messages, so chat sits over your
video with your own fonts and colours, with no CSS and no OBS plugin. If you only
need chat on screen fast, use your channel's popout chat URL instead: it takes
thirty seconds and shows chat exactly as Twitch draws it, dark background
included. The same Browser Source steps work for a YouTube or Kick chat overlay
with that platform's chat URL.

## What an OBS chat overlay is, and what it is not

An OBS chat overlay is a chat feed rendered *into the video* your viewers see.
It is a scene source, so it goes out on stream and ends up in the VOD. That is
different from a **chat dock**, which is a panel inside the OBS window that only
you see. If you want to read chat while you play without showing it to anyone,
you want a dock, not an overlay — see
[OBS chat dock missing? How to get it back](/blog/obs-chat-dock-missing).
If you stream on a single screen, there are other ways to keep chat in view too:
[five setups for reading chat on one monitor](/blog/how-to-read-chat-while-streaming-one-monitor).

Overlays are for viewers watching on a TV or a second screen, for VOD and clip
context ("what was chat reacting to?"), and for streams where the chat *is* the
content.

## Option 1: the popout chat URL (fastest)

Twitch serves a standalone chat page for every channel:

```
https://www.twitch.tv/popout/YOURCHANNEL/chat?popout=
```

Add `?darkpopout` instead of `?popout=` for the dark theme.

1. In OBS, select the scene, then in **Sources** click **+ → Browser**.
2. Paste the popout URL into **URL**.
3. Set **Width** and **Height** in the source's properties — a narrow column
   such as 400 × 800 reads well. Set the size here rather than scaling the source
   in the preview; scaled browser sources look soft.
4. Click **OK**, then drag it where you want it.

The first load may ask you to sign in; do it inside the Browser Source's
**Interact** window (right-click the source → Interact).

**The limitation:** this is Twitch's own page, with Twitch's own background.
OBS's Browser Source applies a default Custom CSS of
`body { background-color: rgba(0, 0, 0, 0); margin: 0px auto; overflow: hidden; }`,
which makes the *page body* transparent, but the popout draws its dark
background on elements inside the body, so the box stays dark. People publish
CSS snippets that target Twitch's internal class names to hide those backgrounds;
they work until Twitch changes its markup, which it does regularly. Treat any
such snippet as temporary.

## Option 2: a chat widget (for a transparent chat overlay)

Overlay services render chat as a page designed to sit over video: transparent
background, message fade-out, custom fonts, badge and emote handling. OBS's own
stream layout tutorial names StreamElements, which combines alerts and a chat
box in one overlay, and notes that Streamlabs widgets also work in OBS through a
Browser Source. NightDev's KapChat is a long-running free option that takes your
channel name in the URL and has a `fade` parameter for message fade-out.

The steps are the same as Option 1: copy the **Widget URL** or **Overlay URL**
from the service, add a Browser Source, paste it in, set the size. Because the
page draws nothing behind the messages, the overlay is transparent by design,
no CSS required.

The trade is a third-party page running in your encoder. Each Browser Source is
a Chromium instance; one is fine, five is a measurable CPU cost on a modest PC.
Tick **Shutdown source when not visible** so the overlay stops rendering in
scenes that do not show it. If your PC is already close to its limit, the
[low-end PC settings guide](/blog/best-obs-settings-for-low-cpu-streaming)
covers the encoder and other settings that take more CPU than one overlay.

## YouTube and Kick chat overlays

**YouTube:** open your live stream's chat and use its menu to pop it out; the
popout URL has the form
`https://www.youtube.com/live_chat?v=VIDEO_ID&is_popout=1`. Note the video ID
changes for every broadcast, so update the source each stream, or use a widget
service that follows your channel.

**Kick:** Kick's chat panel also has a popout option. Copy the address of the
popout window and use it as the Browser Source URL. The widget services above
cover Kick as well.

## Fixes for the usual problems

- **A solid black box instead of chat.** Either the page has not loaded (check
  the URL) or you expected transparency from the popout page. See Option 1's
  limitation; a widget is the fix.
- **Chat stops updating mid-stream.** Open the source's properties and click
  **Refresh cache of current page**, or tick **Refresh browser when scene
  becomes active** so it reloads on every switch.
- **A sign-in prompt on stream.** Use **Interact** to sign in once; the
  Browser Source keeps its own cookies. Do it off-air.
- **Emotes show as text.** KEKW, POGGERS and the other extension emotes exist
  only for viewers with BetterTTV or FrankerFaceZ installed. A Browser Source has
  no extensions, so it shows the words. Widget services often render these
  emotes themselves; check their settings. The glossary explains
  [KEKW, POGGERS and Sadge](/glossary/twitch-emotes).
- **Chat is behind another source.** Sources render in list order; drag the
  Browser Source above the game capture.

## Where streamerOS fits, and where it does not

streamerOS does not render a chat overlay, and this guide would be dishonest if
it pretended otherwise. What it does with chat is read it: Twitch chat over an
anonymous, read-only connection, Kick chat with no account and YouTube chat from
your stream link — one platform or all three at once — into a [Live Cockpit](/features/live-cockpit) beside OBS that sorts
viewers, members and Super Chats as they land, scores the mood of the room, and
saves every line to a [local archive](/features/chat-archive). It then uses what
it reads to act: an [automatic scene switch](/features/scene-switcher) when chat
spikes, and [Aura Studio overlays](/obs-overlays) — Starting Soon screens, lower
thirds and goal bars — that you add as Browser Sources served from your own PC.

So the overlay above shows your viewers the chat; streamerOS is the thing that
watches it for you. It is a Windows app, $29 once after a free trial, available
now.

## Frequently Asked Questions

**How do I add Twitch chat to OBS without a plugin?**
Add a Browser Source with your popout chat URL,
`https://www.twitch.tv/popout/YOURCHANNEL/chat?popout=`. No plugin is involved;
the Browser Source is built into OBS.

**How do I make the Twitch chat overlay transparent?**
Use a chat widget from an overlay service, which draws no background. The
popout page keeps its own dark background, and CSS hacks against it break when
Twitch updates the page.

**Does a chat overlay use a lot of CPU?**
Each Browser Source runs a browser process. One chat overlay is a small cost;
several browser sources add up on a weak PC. Tick "Shutdown source when not
visible" and keep the source's size modest.

**Can I show Twitch and YouTube chat in one overlay?**
Not with the platforms' own popout pages — each shows one platform. Some widget
services offer a merged chat box for multistreaming; check the service's
features. If you only need to *read* every platform in one window (not show it
on stream), see [multistream chat](/multistream-chat).

## What to do next

- **Chat is on screen but you still miss it while playing?** Set up a private
  view as well: [five ways to read chat on one monitor](/blog/how-to-read-chat-while-streaming-one-monitor),
  or [bring back the OBS chat dock](/blog/obs-chat-dock-missing).
- **The stream got choppier after adding the overlay?** Work through
  [the best OBS settings for a low-end PC](/blog/best-obs-settings-for-low-cpu-streaming).
- **Viewers typing KEKW and you are not sure what it means?** The
  [Twitch emotes glossary entry](/glossary/twitch-emotes) explains it.
- **Curious what a chat-reading tool looks like?** The
  [streamerOS live demo](https://demo.streamerosai.com/) runs in your browser on
  sample chat. The app itself (v1.0) has a [7-day free trial](/download).
