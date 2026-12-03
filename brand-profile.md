## Brand Profile
- Brand: Z-One (z-one.dev) - web studio that builds websites with built-in SEO, AIO and GEO, plus the Z-One platform for everything after the click (one inbox, AI reply drafts, bookings, Monday briefing, tasks, cookieless analytics)
- Audience: owners of small businesses: local service businesses AND info-product / digital-product businesses (courses, memberships, coaching, templates)
- Tone: direct, calm, practical (style reference: Alex Hormozi without the hype)
- Platforms: Instagram Reels (main), TikTok, YouTube Shorts
- CTAs: "Comment [WORD] and I'll send you [free resource]" (value videos); z-one.dev only as a quiet sign-off
- Banned: invented statistics or claims, "game-changer", "unlock", "elevate", "delve", "here's the thing", "nobody is talking about", overusing "but", direct hard-sell in value videos | Emoji: none in captions or scripts
- Hook styles to avoid: "STOP scrolling", fake urgency, clickbait the video can't pay off
- Voiceover: English, one plain paragraph without tags (ElevenLabs by the user until 2026-11-16; see the Kokoro line below)
- Content pillars (from 2026-11-15): (1) website and customer tips, (2) Claude tips, tricks and tutorials for everyday small-business work, (3) general small-business value (reviews, Instagram, messages, pricing). Most videos do NOT need to point at a Z-One product; the goal is reach and real value.
- Formats rotate: stickman (story or self-test) and motion graphics (kinetic type, UI close-ups, simulated chat for Claude tutorials). Never more than two videos in a row in the same format.
- Proven formats and rules: see reel-playbook.md (hook checklist, rules v3: value before 10 s, 25–32 s). hook-generator and story-reel-scriptwriter must apply it.
- Hook and script system (from 2026-11-17, every video): Milan Bojić's "50 hookova za Reels", summarised in
  `.claude/skills/hook-generator/references/hook-system-bojic.md` (7 hook groups + golden hook #50, 5 substitutions, 3 layers of the
  first 3 s, red list, 10 script structures, checklist, Mon/Wed/Fri rhythm). The Z-One business card is in section 9 of that file.
- Voiceover (2026-11-17 to 2026-11-22): Kokoro-82M. From 2026-11-23: **no voice and no music by default**; silent, text-led reels with sound effects only (reel-styles-v4.md).
- From 2026-11-25 (after reference.mp4): **story reels for follower growth** in `story-reels/` (reference style: sand paper, cream card, one rust accent;
  4 scenes hook → fact with a number → person → payoff; 10–15 s). Goal is follows, not sales: no link, no offer. CTA panel: "Follow For A New “STORY” Every Day".
  Zejd records the VO; it is transcribed for word timing. SFX from the CC0 library, no music. Ideas and series: `story-reels/IDEAS.md`.
- From 2026-11-25 (Zejd, after the first story previews): story reels are **full-frame** (the card content is the whole video; no sand frame,
  no logo tile, no "Follow For A New STORY" panel). Real photos are allowed (Wikimedia Commons / free licences, credit in caption + CREDITS.txt).
  Voice: Zejd's ElevenLabs. Sound effects quieter and fewer (scene whoosh, rust hit, box punch, payoff drop; no per-word ticks). No corner bracket arrows (from 2026-11-26).
  Topics: web dev, AI, Claude, business. v2 scripts (12–16 s) rejected as too short with no story or value. Current: `story-reels/SCRIPTS-v3.md`
  (35–45 s: hook → story with a setback and a decision → big number → "your move" the viewer can apply today → follow + tomorrow teaser).
- From 2026-11-29: use Krea (MCP, plan Individual Basic) for any image or clip a reel needs (generate_image / generate_video / remove_background / enhance); quote with preflight before expensive jobs. Wikimedia downloads are blocked.
- From 2026-11-29: ElevenLabs connector works. Default VO voice: "Lucan Rook – Energetic Male" (voice_id 15CVCzDByBinCIoCblXo), model eleven_v4, similarity ~75 %, stability 50–74 % (from Zejd's file names). Show the script before generating; each generation spends his credits.
- From 2026-11-29: story reels are black and white (same style). story3.html: SPEC.theme = 'bw'.
- Audience from 2026-12-03: people building sites/apps with AI (vibe coders); hook names them in the first words. Scripts from 2026-11-29: viral-reel-generator skill (.claude/skills/viral-reel-generator) together with the hook system; no brand-origin stories (v3 flopped). Format: a self-test on the viewer's own site or phone, the mechanism, one fix, a loop back, Comment WORD with a real resource.
