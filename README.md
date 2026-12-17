# Agentic Verification for Faithful Image Editing — project page and demo video

Static project page with the demo video (4:01, 1080p30). Layout follows the
UniSER project page. No build step is needed for the page.

## View

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000   # then open http://localhost:8000
```

- No looping clips: every example on the page is a plain image.
- Interactive verification widgets (teaser and "Verification examples" in Results): show a source/edited
  pair, then click "Ask the VLM judge", "Run our verifier", and (Results only) "Show human label".
  Results has 22 held-out human-labeled pairs, switchable with the numbered buttons.
  The verification widgets and the filtering, best-of-K and RL galleries have a Blink view that flips source/edited in place to expose pixel shifts.
- Best-of-K and RL examples are static image rows with numbered buttons to switch examples.
- The demo section plays `static/video/demo_video.mp4`. After uploading the video to YouTube,
  set `YOUTUBE_ID` in `index.html` to switch to the YouTube embed.
- Paper / arXiv / Code / Dataset buttons are disabled until release; BibTeX uses an arXiv placeholder entry.

## Layout

```
index.html                 page
static/css/style.css       styles
static/fonts/              EB Garamond (OFL)
static/fig/*.svg           paper figures used on the page
static/img/                image crops used by the page
static/img/cases/          source/edited images of the 22 verification examples
static/js/page.js          interactive widgets and example galleries
static/js/cases.js         verification examples: held-out pairs with the direct VLM judge
                           (Qwen3.8, no tools: score, keep, rationale excerpt), our checks
                           (GATE/soft, tool, value, pass/fail), gated score, and the human label
static/js/examples.js      teaser/filter/best-of-K/RL/RSI data
static/video/              demo_video.mp4 (final) and its poster
```

## Hosting (GitHub Pages)

The repo is ready for GitHub Pages as-is: `index.html` is at the root, all asset paths are relative,
and `.nojekyll` disables Jekyll processing. To publish, make the repo public, then
Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`.
The page will be served at `https://silongyong.github.io/agentic-verifier/`.
