# REF.md · reference.mp4, measured

Source: reference.mp4, 720×1280, 30 fps, 10.12 s, AAC 44.1 kHz stereo (voice + soft bed + effects).
Measured from extracted frames (full resolution) and the ASR word times of its voice. The build is 1080×1920, so every
measurement below is the reference value × 1.5 (shown as ref → build).

## Story and beats (word times from the transcript)
| Scene | Time | Spoken | On screen | Treatment |
|---|---|---|---|---|
| 1 Hook | 0.00–2.5 | "Her novel was never meant to be published." | "Her novel  never meant to be" (small book serif, builds word by word, re-centres) + **published** (heavy sans, rust, big) | statue with rust scarf rises from the card's bottom edge; huge faint "MITCHELL" drifts behind; hairline + 4-point sparkle draws down the right side |
| 2 Fact | 2.56–5.3 | "Today, Gone with the Wind has sold over 30 million copies," | *Today* (light italic, right) · **GONE WITH THE WIND** (heavy wide caps, right) · object on a dot grid · *has sold over* (condensed italic, left) · **30 million** rust + **copies** dark | card clears; paper scraps tumble across with motion blur |
| 3 Person | 5.36–7.8 | "but Margaret Mitchell wasn't selling romance." | Margaret Mitchell (plain sans; 2nd word grey → dark) · dark square photo · **wasn't selling** (bold) · **Romance** white on dark brown block | photo pushes in; curved hairlines from the photo corners to the card edges; the boxed word punches in |
| 4 Payoff | 7.84–10.1 | "She was selling the will to survive." | she was selling (regular, lowercase) · object in a turning dotted ring · The will to ***survive*** (rust bold italic) | four viewfinder corners close in; object drops in tilted and settles; everything drifts up and holds |
Spoken words dropped on screen: "was" (scene 1), "but" (scene 3), "She"→"she", "the" kept. Pace about 3.1 words/s.

## The frame that never changes
| Element | Ref (px) | Build (px) | Notes |
|---|---|---|---|
| Sand paper | full frame | full frame | #C3AD97 to #C0AB95, fine grain, soft diagonal window-light shadow bands (~118°), slow drift |
| Logo tile | x 319–400, y 35–116 (81×81), r≈14 | x 478–600, y 52–174 (122×122), r 22 | #4F2E26 tile, lighter inner border, soft drop shadow, rust mark #D7775B |
| Card | x 121–599, y 146–1000 visible (478 wide), r≈22 | x 182–899, y 219–1500, r 34 | cream #F4EBE2, top-right light stripes, 1–2 px warm border #E6CDB6, shadow; card sits ON the CTA panel |
| Bracket top-left | arms ~18 px thick from (147,155): down ~125 px (−5°), right ~100 px (+31°) | 27 px thick, 190 / 156 px | #291105, rounded ends, sways ±2° |
| Bracket bottom-right | small, at ~(548–598, 925–975) | ~(822–897, 1388–1463) | same ink, rotated, sways |
| CTA panel | x 64–655, y 952–1209, r≈10 | x 96–983, y 1428–1814, r 16 | dark brown, faint orange/grey code lines, a thin playhead line crawls left → right for the whole reel |
| CTA text | "Comment “CLAUDE” For The" heavy ~30 px white, CLAUDE rust; "Full Guide" heavy ~78 px white with glow | 50 px / 160 px | |

## Type (matched by x-height and letter shapes)
| Role | Reference | Build font |
|---|---|---|
| Hook line | book serif, ~23 px | Source Serif 4, 37 px |
| Accent word | heavy grotesque, rust #C0522D, ~62 px | Archivo 800, 150 px |
| Kicker | light italic sans, ~22 px | Archivo italic 300, 42 px |
| Title | heavy extended caps, ~24 px | Archivo 900, width 112 %, 50 px |
| Setup | condensed italic | Archivo italic, width 75 %, 42 px |
| Number line | bold sans, rust number + dark word | Archivo 800, 58 px |
| Name / lines | plain grotesque medium | Archivo 500, 46 px |
| Boxed word | white bold on #2E1610 block | Archivo 800, 70 px |
Colours: ink #2A1A12, grey #8C7E74, rust #C0522D, cream #F4EBE2, sand #C3AD97, panel #2A1915.

## Motion grammar
Words pop 0 → 1.08 → 1.0 (~0.11 s + 0.1 s) on the frame they are spoken. Images ease in with a short overshoot. Scene change:
content clears in ~0.15 s (fade + lift), frame layer untouched. Constant drift: ghost word, hero rise, photo push-in, ring rotation, playhead.

## Sound (heard in the reference)
Voice on top; a soft continuous bed; a whoosh on each scene change; light ticks as words land; a paper flutter under the scraps;
a deeper hit under each rust word. Our build: no music, the same effect grammar from the CC0 library, voice on top.
