# v12 "Z-One Motion": one style built from the best parts of the earlier reels

Compared: silent-reels 01–03, story v3–v11, karton ads, zone-leave/after-job/calm-reply/claude-price/insta-bio, kuran-promo, lp-intro.
v10/v11 read as slides: a static centred line plus a small card, a hard change every beat. Kept from each:

| From | Element kept |
|---|---|
| silent-reels (rules v4) | background flips black/white, blur-in kinetic words, a change every 0.3–1.2 s |
| v6 "invisible" | giant condensed display type (Archivo, wdth axis animated), editorial corner marks and mono labels |
| story v3–v11 | the pink ball that hops onto key words and elements |
| karton ads | real product and real screens moving inside the frame (frame sequences, 3D boxes via karton/vendor/box3d.js) |
| zone-leave / after-job | phone UI as the stage, notification drop + shake, countdown ring |
| canvas explainer idea | ONE continuous camera over a canvas of stations; ends by pulling back to show the whole path |

Rules
1. No slide cuts. The camera glides between stations (expo in-out) over a dot grid, so every move reads as motion; it also breathes when "still".
2. Every scene change is the ball: it lands, then a pink circle and the new background circle expand from it (wipe), the camera moves under the cover.
3. Type is animated per word (rise + blur + spring, width morph for big words, drawn strike and squiggle). Max ~6 words on screen.
4. Palette: #0B0B0C / #F4F4F2 + pink #FF3D8B only. Photos greyscale.
5. Sound: tick per word, whoosh+thud per wipe, swish per camera move, clock ticks for counters (cues collected by the page, `v12/dumpcues.mjs`).

Pipeline: `node v12/dumpcues.mjs v12/<d>/page.html` → `python3 ../silent-reels/mix.py ../story-reels/v12/<d>` →
`node ../silent-reels/render.mjs v12/<d>/page.html out/v12/<d>_raw.mp4 30 2 4` → `bash v12/master12.sh <d>` (compressor + limiter, measured on the MP4).
