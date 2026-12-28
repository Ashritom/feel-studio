# FEEL. Studio — v2.0

A zero-dependency emotion-based website creator. Design layered, interactive personal experiences with precise canvas geometry, media, themes, scenes and custom actions. No installation, sign-in, npm, API key or paid backend is required.

## Try FEEL immediately

Open **FEEL-Studio-Offline-v2.0.html** in Chrome or Edge. It includes the editor, recipient renderer, imagery and fonts. Alternatively extract the GitHub ZIP and open `index.html`.

The first-run tour explains presets, resizing, layers, styling, preview and sharing. Reopen it from **Studio guide** anytime. Your existing drafts are retained where your browser and origin allow; back up projects as JSON before upgrading/moving files.

## Creator workflow

1. Choose **Simple** for content and style, or **Studio** for precise placement and actions. Open **Presets** to choose a ready-to-edit layered composition, or create a blank canvas. Apply the 12 emotion themes separately.
2. In **Elements**, click or drag any widget onto the canvas. In free canvas, drag to move, and pull any of eight handles to resize. Hold Shift on a corner to keep the aspect ratio. The **Position** tab offers exact X/Y/width/height values, alignment, duplicate, lock, and stacking. Arrow keys move by one pixel (one grid cell in Snap); Shift increases the step and Alt bypasses snap.
3. Use **Layers** to select overlapping items, move one forward/backward, lock or hide. Check multiple layers and choose Group to move them together. Add a heading over a photo or use the Photo widget's built-in text overlay, shading, crop and fit controls.
4. In **Page settings → Design**, choose canvas dimensions, choose Free (no guides, no snap), Grid (guides only), or Snap (guides and cell-aligned movement). Alt temporarily bypasses snap. Set grid spacing separately. Every scene can have a different size. Select Mobile to edit its own frames and font sizes; regenerate the mobile layout in Page settings. Free-canvas layouts preserve positions and scale proportionally to the viewport; choose centered stack, top-aligned stack or flow for responsive reflow instead. If an element's content exceeds its frame, resize it or reduce its font size.
5. Adjust each widget's content, visual style and actions. Use **Style** to set motion duration, travel depth and delay. Page Design controls live wallpapers (animated GIF/WebP or looping muted video, plus simulated pan/zoom/float), magical effect speed, density, depth, size, opacity, position, and scene transition speed. External media URLs must be direct links to compatible files.
6. Create/duplicate/reorder scenes. Open **Flow** to see scene connections and add event/action rules without code. Set a button's action to navigate to another scene. For a nested secret inside a letter, set the clickable phrase and action in its Content tab (the phrase must occur in the letter).
7. In an Audio or Video widget, choose **Play on click** or **Always play**. Configure volume, loop, initial mute, playback controls and (for audio) continuity across scenes. In Actions, link a separate element to Play media. Automatic media and live video wallpapers show a permission screen before revealing the page. Customize it via Page settings → Entry; choose Enter with sound or Continue without sound. Later recipients can mute or enable sound via the sound control. Detailed playback controls can be hidden; a minimal play/pause button remains.
8. Use **Preview** to interact with the recipient experience, switch desktop/mobile, and check text readability and scene interactions. System, light and dark studio modes are independent of the recipient theme.
9. Record a voice note from an audio widget if your browser supports microphone recording. Image optimization is optional in Page settings. Save a JSON backup in Projects. **Share** gives a link snapshot when hosted on GitHub Pages, or download the self-contained recipient HTML.

## Media

| Media | Maximum per upload |
| --- | ---: |
| Image (including GIF/WebP) | 25 MB |
| Audio | 60 MB |
| Video (including wallpaper) | 150 MB |
| Total embedded media per project | 250 MB |

Sizes are configured in MiB (1024×1024 bytes). Drafts use IndexedDB when available, with a localStorage fallback and migration from older local drafts. The practical limit depends on browser quota, memory, and media format; not every codec is supported on every device. MP4/H.264, WebM, JPEG, PNG, GIF, WebP and ordinary MP3 are practical formats. Larger project JSON and HTML exports use additional memory. Save backups, use direct media URLs if appropriate, and avoid filling browser storage.

## GitHub Pages (one-time deployment)

1. Create a **public** GitHub repository, e.g. `feel-studio`.
2. Extract the ZIP and upload its **contents** to the repository root. Make sure `index.html`, `view.html`, `studio.js`, `model.js`, `renderer.js`, `studio.css`, `view.js` and `assets/` are at the root. Keep `.nojekyll` if available. Do not upload private project JSON, personal photos or drafts as public files.
3. In GitHub, go to **Settings → Pages**, choose **Deploy from a branch**, `main` and `/ (root)`, then save.
4. Open the Pages URL, usually `https://YOUR-USERNAME.github.io/feel-studio/`.
5. Create a project and click **Share → Copy link**. Its recipient URL points to `view.html#feel=...`, not the studio. No recipient account or installation is needed.

## Sharing and privacy

Static GitHub Pages has no upload database. A share link contains the compressed page snapshot in its URL fragment, so changing the draft does not change a shared page. Anyone with the full unencrypted link can read it. For extra privacy, select Password-protect and choose a password of at least eight characters. AES-GCM with a password-derived key encrypts the snapshot on the creator's device; share the password separately. Passwords are not stored. A strong unique password is recommended. Encryption requires a compatible secure-context browser. Anyone with the password can open or copy the content; there is no revocation, and linked external media is not itself encrypted by FEEL.

Use Copy link, native Share (when the browser supports it), or a locally generated QR code for short enough links. Long and media-heavy projects should be sent as **Download standalone HTML** (optionally encrypted) or use direct authorized media URLs. Standalone HTML embeds local uploads, preset images, fonts and interactions; remote media still requires internet. The time capsule uses the recipient device's local clock, not a secure server-side date lock. A recipient can save a keepsake if the creator enables it. Browser drafts are local, not synced between devices. Audio permission is per viewer session. Browser and device restrictions may require a second tap; some codecs are not supported. There is no central account, analytics, shared template marketplace, response collection or server storage.

## Included

- 12 distinct, complete compositions: The Love Note, Birthday Carnival, The Night Sky, The Memory Archive, A Garden of Thanks, One Beautiful Question, A Quiet Beginning, Across the Distance, The Good Days, A Brighter Tomorrow, A Place to Breathe, The Next Chapter.
- 12 emotion palettes, 18 original generated photos and magical images.
- 26 widgets: existing 20 plus constellation, scratch-to-reveal, press-and-hold, carousel, photo puzzle and time capsule.
- Studio/Simple views, independently editable desktop/mobile layouts, true Free/Grid/Snap, layer grouping, categorized collapsible settings, and searchable presets.
- Flow story map and event/action rule editor, branching choices, confetti, reveal, custom messages, media playback and external links.
- Voice recording, image optimization, password-protected links and HTML, locally generated QR and recipient keepsakes.

All sample text is editable. Bundled fonts include their SIL Open Font License notices. The bundled QR encoder retains its original license notices.

## Project structure

- `index.html`, `studio.css`, `studio.js`: creator UI, tour, persistence, controls, export
- `model.js`: project schema, templates, element geometry, normalization and share encoding
- `renderer.js`: shared screen renderer, interactions, motion and layout
- `view.html`, `view.js`: recipient viewer
- `assets/`: photos, fonts, licenses
- `tests/model.test.cjs`: dependency-free unit tests
- `scripts/build-offline.cjs`: standalone editor builder

Optional development (Node.js only): `node --test tests/model.test.cjs`; `node scripts/build-offline.cjs`. No runtime dependency install.
