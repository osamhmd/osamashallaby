# Osama Shallaby — Frontend Portfolio

Static portfolio built with vanilla HTML, CSS, and JavaScript. No build step or dependencies required.

**Live Demo:** <https://osamhmd.github.io/osama-shalaby/>

## Structure

```text
osama-shalaby/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/
        ├── placeholder.svg      # Shown automatically when a screenshot is missing
        ├── og-cover.png         # Link-preview image (text-only cover, 1200x630)
        └── projects/            # Put your project screenshots here
```

All paths are relative (no leading `/`), so the site works cleanly from its GitHub Pages URL: `https://osamhmd.github.io/osama-shalaby/`.

## Add project screenshots

Capture each live demo at **1440 × 900** (16:10) and save as PNG or WebP (ideally under 300 KB) in `assets/images/projects/` using these exact filenames:

| Project | Live Demo | Filename |
| --- | --- | --- |
| Contact Hub | [Contact Hub](https://osamhmd.github.io/Contact-Hub/) | `contact-hub.png` |
| What's For Dinner | [What's For Dinner](https://osamhmd.github.io/what-s-for-dinner/) | `whats-for-dinner.png` |
| Games Arena | [Games Arena](https://osamhmd.github.io/Games-Arena/) | `games-arena.png` |
| DJI Mavic 4 Pro | [DJI Mavic 4 Pro](https://osamhmd.github.io/DJI-Mavic-4-Pro/) | `dji-mavic-4-pro.png` |
| Focus Room | [Focus Room](https://osamhmd.github.io/focus-room/) | `focus-room.png` |
| SkyMotion | [SkyMotion](https://osamhmd.github.io/SkyMotion/) | `skymotion.png` |
| Mercedes-Benz Concept | [Mercedes-Benz Concept](https://osamhmd.github.io/mercedes/) | `mercedes-concept.png` |

> **Chrome tip:** Open DevTools → press `Ctrl+Shift+M` → set viewport to `1440 × 900` → press `Ctrl+Shift+P` → run **"Capture screenshot"** (avoid *full size screenshot* so the aspect ratio stays 16:10).

To use another name or format (e.g. `.webp`), update the `src` attribute of that project's `<img>` tag in `index.html`. Until a file exists, `placeholder.svg` is displayed automatically.

## Run locally

* **VS Code (recommended):** Open this folder in VS Code, install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.
* **Python:** Run the following command from the project root, then open `http://localhost:8000`:

  ```bash
  python -m http.server 8000
  ```

## Deploy on GitHub Pages

1. Keep the project files at the root of the repository (`index.html` at the top level).
2. Stage, commit, and push your changes:

   ```bash
   git add .
   git commit -m "Update portfolio"
   git push
   ```
3. Go to repository **Settings → Pages → Build and deployment → Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
4. Wait about a minute, open <https://osamhmd.github.io/osama-shalaby/>, and hard-refresh (`Ctrl+Shift+R`) if you still see old content.

## Open Graph metadata (after deploying)

Social platforms require absolute URLs for link previews. In `index.html`, update `og:image` and `twitter:image` and add `og:url`:

```html
<meta property="og:url" content="https://osamhmd.github.io/osama-shalaby/" />
<meta property="og:image" content="https://osamhmd.github.io/osama-shalaby/assets/images/og-cover.png" />
<meta name="twitter:image" content="https://osamhmd.github.io/osama-shalaby/assets/images/og-cover.png" />
```

After pushing, verify the preview using the LinkedIn Post Inspector or the Facebook Sharing Debugger.

