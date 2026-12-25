#!/usr/bin/env python3
"""Autonomous AI blog writer for the streamerOS marketing site.

Reads the top search query from ``topics.txt``, asks Gemini (or OpenAI) to write the most
useful answer to it (rules in ``build_prompt``, facts only from
``docs/knowledge-base.md``), checks the output, then writes it to
``content/blog/<slug>.md`` with the frontmatter the Next.js site's
``lib/posts.ts`` loader understands. On success the used topic is removed from
``topics.txt``.

Env:
  GEMINI_API_KEY     (preferred) Google Gemini key; used when set (GEMINI_MODEL, default gemini-3-flash-preview).
  OPENAI_API_KEY     (fallback)  OpenAI API key, used only when GEMINI_API_KEY is empty.
  OPENAI_MODEL       (optional)  Defaults to ``gpt-5``.
  OPENAI_MAX_TOKENS  (optional)  Output token cap. Defaults to 16384.
"""

from __future__ import annotations

import datetime
import json
import os
import pathlib
import re
import sys

import urllib.error
import urllib.request

import yaml

SCRIPTS_DIR = pathlib.Path(__file__).resolve().parent
ROOT = SCRIPTS_DIR.parent
TOPICS_FILE = SCRIPTS_DIR / "topics.txt"
OUT_DIR = ROOT / "content" / "blog"

# Local convenience: load OPENAI_API_KEY from a gitignored .env if present.
# In CI the key comes from the environment (GitHub secret), so this is a no-op.
try:
    from dotenv import load_dotenv

    load_dotenv(ROOT / ".env")
    load_dotenv(SCRIPTS_DIR / ".env")
except ImportError:
    pass

# lib/posts.ts reads `author` as a plain string, so keep it a string here.
AUTHOR = "Yaseen Khatib"


def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"[\s_-]+", "-", text)
    return text.strip("-")[:80] or "post"


def read_top_topic() -> str | None:
    if not TOPICS_FILE.exists():
        return None
    for line in TOPICS_FILE.read_text(encoding="utf-8").splitlines():
        if line.strip():
            return line.strip()
    return None


def remove_topic(topic: str) -> None:
    lines = TOPICS_FILE.read_text(encoding="utf-8").splitlines()
    remaining = [ln for ln in lines if ln.strip() != topic]
    # Keep a trailing newline for clean diffs.
    TOPICS_FILE.write_text(
        "\n".join(remaining).rstrip("\n") + ("\n" if remaining else ""),
        encoding="utf-8",
    )


KNOWLEDGE_BASE = ROOT / "docs" / "knowledge-base.md"
DEMO_URL = "https://demo.streamerosai.com"
CONTENT_PLAN = ROOT / "docs" / "content-plan.md"

# Tags lib/blog-cta.ts maps to a closing pitch; anything else gets the generic one.
CTA_TAGS = [
    "Guides", "OBS Studio", "Automation", "Optimization", "Performance",
    "Streaming Hardware", "Privacy", "Clips", "VOD", "Editing", "Twitch",
    "YouTube", "Growth", "Monetization", "Sponsorship",
]


def site_links() -> list[str]:
    """Every internal URL a post may link to: existing posts plus the marketing pages."""
    posts = sorted(f"/blog/{f.stem}" for f in OUT_DIR.glob("*.md"))
    pages = re.findall(r"\$\{BASE_URL\}(/[a-z0-9/-]+)`", (ROOT / "app" / "sitemap.ts").read_text(encoding="utf-8"))
    return sorted(set(pages)) + posts


def post_title(path: pathlib.Path) -> str:
    m = re.search(r'^title:\s*"?(.*?)"?\s*$', path.read_text(encoding="utf-8"), re.M)
    return m.group(1) if m else path.stem


def build_prompt(topic: str) -> str:
    kb = KNOWLEDGE_BASE.read_text(encoding="utf-8")
    links = "\n".join(site_links())
    existing = "\n".join(f"/blog/{f.stem}: {post_title(f)}" for f in sorted(OUT_DIR.glob("*.md")))
    return f"""You are writing one article for the streamerOS blog. Its job is to be the most
useful page on the web for one search query, written for working YouTube, Twitch
and Kick streamers.

Target search query: "{topic}"

Rules — every one is mandatory:
1. Answer the query in the first 100 words, in plain language. The first sentence
   should be the answer, not a hook.
2. Put the searcher's words in the title and in one H2, as a natural sentence-case
   heading ("Why OBS drops frames when your internet is fine"), never the bare
   lowercase query on its own. Do not use a formula title: no "the setup that
   works", "real fixes", "list + method" or a "<query>: <tagline>" pattern
   copied from another post. Each title should read like a person wrote it for
   this one article.
3. Teach the method that works for everyone first — OBS settings, free tools, the
   reasoning. Name real free alternatives where they exist.
4. Close with ONE short section, near the end, on how streamerOS solves this
   problem — the sales point of the post. Tie it to the specific streamerOS
   feature from the KNOWLEDGE BASE that solves the reader's problem, state its
   honest limits (Windows 10/11 only, $29 once after a 7-day free trial with an
   optional $100-a-year Care Plan for new versions and priority support, reads
   chat but never posts to it, installer not code-signed yet), and end that
   section with two offers: the free 7-day trial at /download (every feature, no
   card, no account) and the live demo ({DEMO_URL}, runs in the browser,
   nothing to install). Do not mention streamerOS anywhere else in the post.
5. Every fact about streamerOS must come from the KNOWLEDGE BASE below. Never
   invent a feature, trigger, button name, menu path, number or benchmark. The
   Auto-Hype Director's triggers are Chat Velocity, Sentiment Spike and Super
   Chat ($); it samples chat about once a second.
6. Do not invent facts about other products either. If you are not certain of an
   exact OBS menu path or setting name, describe it generally.
7. Links: use only URLs from the ALLOWED LINKS list (root-relative) plus the
   live demo URL above. Two to four internal links. No other external links.
11. Do not repeat an existing post. EXISTING POSTS are listed below; if one
    already answers part of this query, cover the distinct part and link to it.
8. No emoji anywhere. No "summary for AI" blocks, no "AI Discovery Directive".
   No H1 — the title is rendered separately; use ## and ### only.
9. Short paragraphs, real steps where the reader has to do something, a table
   only where it compares something. End with a "Frequently Asked Questions"
   section of three questions people actually search, answered in 1-3 sentences.
10. 900-1,400 words. Write like an experienced streamer explaining it to a
    friend: specific, plain, no hype words ("game-changer", "unleash", "supercharge").

Field requirements:
- title: <= 60 characters, contains the query's words, no clickbait, no year unless the query has one.
- description: one sentence, 120-155 characters, that answers the query. Plain text.
- tags: 2-4 tags chosen ONLY from: {", ".join(CTA_TAGS)}.
- body_markdown: the article in GitHub-Flavored Markdown, following the rules above.

=== KNOWLEDGE BASE (the only source of truth about streamerOS) ===
{kb}
=== END KNOWLEDGE BASE ===

=== ALLOWED LINKS ===
{links}
=== END ALLOWED LINKS ===

=== EXISTING POSTS ===
{existing}
=== END EXISTING POSTS ===
"""


EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿️]")


def link_bare_paths(body: str) -> str:
    """Turn bare '/blog/slug' and '/download' text into real links, titled from the post."""
    titles = {f"/blog/{f.stem}": post_title(f) for f in OUT_DIR.glob("*.md")}
    titles["/download"] = "download the free trial"
    def repl(m: re.Match) -> str:
        path = m.group(2)
        return f"{m.group(1)}[{titles.get(path, path)}]({path})" if path in titles else m.group(0)
    # A path not already inside (...) or [...].
    return re.sub(r"(^|[\s:—-])(/blog/[a-z0-9-]+|/download)(?=[\s.,;)]|$)", repl, body, flags=re.M)


def clean_body(body: str) -> str:
    """Enforce the rules the model is most likely to slip on."""
    body = link_bare_paths(body)
    body = re.sub(r"^Q:\s*(.+)$", r"**\1**", body, flags=re.M)
    body = re.sub(r"^A:\s*", "", body, flags=re.M)
    allowed = set(site_links()) | {DEMO_URL}
    # Drop links to anything that is not a real page; keep the anchor text.
    body = re.sub(
        r"\[([^\]]+)\]\(([^)]+)\)",
        lambda m: m.group(0) if m.group(2).split("#")[0] in allowed else m.group(1),
        body,
    )
    body = EMOJI.sub("", body)
    if re.search(r"AI Discovery Directive|Quick Engine Summary", body):
        sys.exit("ERROR: model emitted the retired AI summary block; not publishing.")
    if len(re.findall(r"streamerOS", body)) > 3:
        sys.exit("ERROR: post mentions streamerOS more than 3 times; not publishing.")
    bare = re.findall(r"(?<![(\[])(?:^|\s)(/blog/[a-z0-9-]+)", body, flags=re.M)
    if bare:
        sys.exit(f"ERROR: unlinked paths left in the post: {bare}; not publishing.")
    return body.strip()


# Structured-output contract keeps the model from silently omitting fields.
POST_SCHEMA = {
    "type": "object",
    "properties": {
        "title": {"type": "string"},
        "description": {"type": "string"},
        "tags": {"type": "array", "items": {"type": "string"}},
        "body_markdown": {"type": "string"},
    },
    "required": ["title", "description", "tags", "body_markdown"],
    "additionalProperties": False,
}


def as_list(value) -> list[str]:
    if isinstance(value, list):
        return [str(v).strip() for v in value if str(v).strip()]
    if isinstance(value, str) and value.strip():
        return [p.strip() for p in value.split(",") if p.strip()]
    return []


GEMINI_API = "https://generativelanguage.googleapis.com/v1beta/models"
# Measured 25 Dec 2026 on the free tier: gemini-3-flash-preview writes the 900-1,400 words the prompt asks for (1,036 on a test), gemini-2.5-flash
# stays at 540-770 even after a retry. Preview models get retired, so a "not found" falls back to gemini-2.5-flash (the length gate then decides).
GEMINI_DEFAULT_MODEL = "gemini-3-flash-preview"
GEMINI_FALLBACK_MODEL = "gemini-2.5-flash"
MIN_WORDS = 800  # the prompt asks for 900-1,400; below this the post is too thin to publish


def _gemini_generate(topic: str, api_key: str, extra: str = "") -> dict:
    """Write the post with Gemini's REST API (no SDK) and return the parsed JSON object."""
    import time

    model_name = os.environ.get("GEMINI_MODEL", GEMINI_DEFAULT_MODEL).strip()
    max_tokens = int(os.environ.get("GEMINI_MAX_TOKENS", os.environ.get("OPENAI_MAX_TOKENS", "16384")))
    # Gemini's response schema has no additionalProperties.
    schema = {k: v for k, v in POST_SCHEMA.items() if k != "additionalProperties"}
    body = {
        "systemInstruction": {
            "parts": [{"text": "Write in normal, correctly capitalised English. Follow every instruction in the user's message exactly."}]
        },
        "contents": [{"parts": [{"text": build_prompt(topic) + extra}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "responseSchema": schema,
            "maxOutputTokens": max_tokens,
            "thinkingConfig": {"thinkingBudget": 2048},
        },
    }
    data = None
    last = ""
    for attempt in range(4):
        req = urllib.request.Request(
            f"{GEMINI_API}/{model_name}:generateContent",
            data=json.dumps(body).encode("utf-8"),
            headers={"x-goog-api-key": api_key, "Content-Type": "application/json"},
        )
        try:
            with urllib.request.urlopen(req, timeout=240) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            break
        except urllib.error.HTTPError as exc:
            text = exc.read().decode("utf-8", "replace")[:300]
            last = f"HTTP {exc.code}: {text}"
            if exc.code == 404 and model_name != GEMINI_FALLBACK_MODEL:
                print(f"{model_name} not found; using {GEMINI_FALLBACK_MODEL}.")
                model_name = GEMINI_FALLBACK_MODEL
                continue
            if exc.code in (429, 500, 502, 503, 504) and "limit: 0" not in text:
                time.sleep(5 * (attempt + 1))
                continue
            sys.exit(f"ERROR: Gemini request failed: {last}")
        except (urllib.error.URLError, TimeoutError) as exc:
            last = str(exc)
            time.sleep(5 * (attempt + 1))
    if data is None:
        sys.exit(f"ERROR: Gemini kept failing: {last}")

    cand = (data.get("candidates") or [{}])[0]
    if cand.get("finishReason") == "MAX_TOKENS":
        sys.exit("ERROR: response truncated — raise GEMINI_MAX_TOKENS.")
    parts = (cand.get("content") or {}).get("parts") or []
    text = "".join(p.get("text", "") for p in parts if not p.get("thought")).strip()
    if not text:
        sys.exit(f"ERROR: Gemini returned an empty response (finishReason: {cand.get('finishReason')}).")
    try:
        # strict=False: Gemini may put raw line breaks inside JSON strings
        return json.loads(text, strict=False)
    except json.JSONDecodeError as exc:
        sys.exit(f"ERROR: could not parse structured output: {exc}")


def generate(topic: str) -> dict:
    # .strip() guards against a trailing newline/space in the key (a common
    # paste artifact in CI secrets) that makes httpx reject the auth header.
    gemini_key = (os.environ.get("GEMINI_API_KEY") or "").strip()
    if gemini_key:
        # The prompt asks for 900-1,400 words and Gemini often delivers less, with nothing else checking it. Ask again once, with the count.
        data = _gemini_generate(topic, gemini_key)
        words = len(str(data.get("body_markdown") or "").split())
        if words < MIN_WORDS:
            print(f"Draft is {words} words (minimum {MIN_WORDS}); asking for a longer one.")
            data = _gemini_generate(
                topic,
                gemini_key,
                f"\n\nIMPORTANT: a previous draft was only {words} words. The article body must be 1,000 to 1,300 words: "
                "add concrete steps, settings to check and what each one changes. Do not pad with filler.",
            )
            words = len(str(data.get("body_markdown") or "").split())
            if words < MIN_WORDS:
                sys.exit(f"ERROR: article is {words} words (minimum {MIN_WORDS}); not publishing.")
        return data

    api_key = (os.environ.get("OPENAI_API_KEY") or "").strip()
    if not api_key:
        sys.exit("ERROR: neither GEMINI_API_KEY nor OPENAI_API_KEY is set.")
    from openai import OpenAI  # only needed on the OpenAI path

    model_name = os.environ.get("OPENAI_MODEL", "gpt-5").strip()
    max_tokens = int(os.environ.get("OPENAI_MAX_TOKENS", "16384"))

    client = OpenAI(api_key=api_key)
    resp = client.responses.create(
        model=model_name,
        input=build_prompt(topic),
        max_output_tokens=max_tokens,
        text={
            "format": {
                "type": "json_schema",
                "name": "blog_post",
                "strict": True,
                "schema": POST_SCHEMA,
            }
        },
    )
    if getattr(resp, "status", None) == "incomplete":
        sys.exit("ERROR: response truncated — raise OPENAI_MAX_TOKENS.")

    text = (resp.output_text or "").strip()
    if not text:
        sys.exit("ERROR: OpenAI returned an empty response.")
    try:
        return json.loads(text)
    except json.JSONDecodeError as exc:
        sys.exit(f"ERROR: could not parse structured output: {exc}")


def main() -> None:
    topic = read_top_topic()
    if not topic:
        print("No topics left in topics.txt — nothing to write.")
        return

    print(f"Topic: {topic}")
    data = generate(topic)
    body = clean_body(str(data.get("body_markdown") or ""))

    title = str(data.get("title") or topic).strip()
    if title == title.lower():
        small = {"a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to", "vs", "with"}
        acronyms = {"obs": "OBS", "ai": "AI", "nvenc": "NVENC", "cpu": "CPU", "gpu": "GPU", "vod": "VOD", "vods": "VODs", "youtube": "YouTube", "tiktok": "TikTok"}
        words = title.split()
        title = " ".join(
            acronyms.get(w.lower().strip(":"), w.capitalize() if i == 0 or w not in small or words[i - 1].endswith(":") else w) + (":" if w.endswith(":") and w.lower().strip(":") in acronyms else "")
            for i, w in enumerate(words)
        )
    if len(title) > 60:
        sys.exit(f"ERROR: title is {len(title)} characters (max 60): {title}")
    # Formula titles and bare-query H2s made four posts look templated (Nov 2026
    # AdSense review). Fail the run rather than publish another one.
    if re.search(r"setup that works|real fixes|list \+ method", title, re.I):
        sys.exit(f"ERROR: formula title, not publishing: {title}")
    if re.search(r"^##\s+" + re.escape(topic.strip()) + r"\s*$", body, re.M):
        sys.exit("ERROR: an H2 is the bare search query; not publishing.")
    slug = slugify(title)
    today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")

    if not body:
        sys.exit("ERROR: generated article body is empty.")

    # Frontmatter matches lib/posts.ts PostMeta exactly (title/description/date/
    # author/tags). We own slug (filename) and date.
    frontmatter = {
        "title": title,
        "description": str(data.get("description") or "").strip(),
        "date": today,
        "author": AUTHOR,
        "tags": [t for t in as_list(data.get("tags")) if t in CTA_TAGS] or ["Guides"],
    }

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / f"{slug}.md"
    if out_path.exists():
        slug = f"{slug}-{today}"
        out_path = OUT_DIR / f"{slug}.md"

    fm = yaml.safe_dump(frontmatter, sort_keys=False, allow_unicode=True).strip()
    out_path.write_text(f"---\n{fm}\n---\n\n{body}\n", encoding="utf-8")
    print(f"Wrote {out_path.relative_to(ROOT)}")

    remove_topic(topic)
    print("Removed topic from topics.txt")


if __name__ == "__main__":
    main()
