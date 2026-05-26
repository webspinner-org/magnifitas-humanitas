# Magnifica Humanitas — Project Notes

_Last updated: 2026-05-25_

## What this is
An **informative, well-illustrated HTML slide show** presenting the plain-English text of Pope Leo XIV's first encyclical, **_Magnifica Humanitas_** — "On Safeguarding the Human Person in the Time of Artificial Intelligence" (signed 15 May 2026). The encyclical: 245 paragraphs, Introduction + 5 chapters + Conclusion; central image = the **Tower of Babel** (dehumanizing technological power) vs. **rebuilding Jerusalem** under Nehemiah (shared, human-centered construction).

This deck is best described as a **"visual reading" / illuminated digital edition** — a gateway to the document, not a substitute for it.

## Files
| File | Role |
|---|---|
| `Magnifica Humanitas - Leo XIV.txt` | Full plain text from vatican.va. **Source of truth — quote with ¶ numbers.** |
| `magnifica-humanitas-slideshow.html` | The deliverable: self-contained 31-slide deck. |
| `IMAGE-PROMPTS.md` | Ready-to-paste image prompts (gold/indigo "fresco-meets-circuitry" style, 1536×1024). |
| `images/` | Final named PNGs the deck loads (28 referenced + a few extras/variants). |
| `untitled-images/` | John's original ChatGPT image files — **left untouched.** |
| `capture.js`, `captures/`, `node_modules/` | Playwright/Chromium test harness. |

## Using the deck
Open `magnifica-humanitas-slideshow.html` in a browser. Nav: **← →** / Space / Home / End · **M** = index · **F** = fullscreen · deep-link `#N`. Slides use real pull-quotes and ¶ references and follow the document's own chapter structure. Images auto-load from `images/`; missing ones fall back to styled placeholders.

## Images — how they were mapped (important)
John generated 32 PNGs in ChatGPT from `IMAGE-PROMPTS.md` (31 prompts; 3 optional). Mapping was done **by viewing content**, not by order, because:
- Sources 1–8 → prompts 01–08; sources **9 & 10 are extra "image-of-god" portraits** (slide 8 has 3 takes — primary is `08-image-of-god.png`, others `-alt1/-alt2`); sources 11–32 → prompts 10–31.
- Prompt **09-five-principles was never generated** (that slide is text-only, so no image is needed).
- `06-…` and `27-…` are background images that exist but are **currently unused** (those slides are text-only). They could be wired in as faint backgrounds.

⚠️ When copying/renaming images, **verify byte-for-byte** (`cmp -s`) — an early copy silently shifted every file by one.

## Testing
Playwright + Chromium are installed. To screenshot slides:
```
node capture.js 1,2,3 1440 900   # slides, width, height -> captures/sNN_WxH.png
```
It drives the deck's `window.go(index)` (hash deep-links don't re-navigate). Verified good at 1366×768, 1440×900, 1920×1080, and short windows.

Layout model: each slide flex-centers its content with HUD-safe padding; split slides use a generous column gap, and **image-left (`.split.reverse`) slides get extra `padding-left` on the text** so type isn't crammed against the image.

## Open decision (awaiting John)
Is the deck "enough," or should it carry **more prose**? Current recommendation: it's a strong gateway but a thin standalone (slides can't carry the encyclical's reasoning). Best next step if depth is wanted: a **per-slide notes layer** (1–2 faithful paragraphs revealed on toggle). Alternatives: a companion reader's-guide essay, or a scrollytelling long-read. Offered to draft notes for one slide first to set the voice — **no work started yet.**
