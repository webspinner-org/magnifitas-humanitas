# Magnifica Humanitas — A Visual Reading

A self-contained, illustrated **HTML slide show** presenting Pope Leo XIV's first
encyclical, **_Magnifica Humanitas_** — "On Safeguarding the Human Person in the
Time of Artificial Intelligence" (signed 15 May 2026).

The deck distills the encyclical's argument across 31 slides, using the document's
own pull-quotes and paragraph references, and follows its central image: the choice
between building the **Tower of Babel** (dehumanizing technological power) and
**rebuilding Jerusalem** under Nehemiah (shared, human-centered construction).

## View it

Open **`magnifica-humanitas-slideshow.html`** in any modern browser. No build step.

- Navigate: **← / →**, **Space**, **Home / End**
- **M** — slide index · **F** — fullscreen · deep-link a slide with `#N` (e.g. `…html#12`)

Images load from `images/`; any missing file falls back to a styled placeholder.

## Contents

| Path | Description |
|------|-------------|
| `magnifica-humanitas-slideshow.html` | The slideshow (the deliverable). |
| `images/` | Artwork the deck loads. |
| `IMAGE-PROMPTS.md` | The prompts used to generate the artwork (with the shared art-direction style). |
| `Magnifica Humanitas - Leo XIV.txt` | Plain-text source of the encyclical (see attribution below). |
| `PROJECT-NOTES.md` | Project background, decisions, and status. |
| `capture.js` | Playwright/Chromium screenshot harness for testing the layout. |

## Testing the layout

```bash
npm install
node capture.js 1,2,3 1440 900   # slides, width, height -> captures/sNN_WxH.png
```

## Attribution & license

- **Code, layout, and original artwork** in this repository are released under the
  **Apache License 2.0** (see `LICENSE`).
- **The text of the encyclical** (`Magnifica Humanitas - Leo XIV.txt`) and any
  direct quotations are © **Libreria Editrice Vaticana / Dicastery for
  Communication**. They are included here for study and are not covered by the
  repository's license; all rights remain with the Holy See.
