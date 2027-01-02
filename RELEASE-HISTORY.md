# FEEL Studio — v4.4 QA release candidate · The Art of Feeling

See [QA-v4.4-HTML-VIEWER.md](QA-v4.4-HTML-VIEWER.md) for the current HTML-only sharing and Viewer release. Earlier features are retained; old sharing instructions in archived release notes are historical.
A zero-dependency emotion-based website creator. Design layered, interactive personal experiences with precise canvas geometry, media, themes, scenes and custom actions. The offline editor and GitHub Pages version require no installation, sign-in, npm, API key or backend. Optional hosted publishing requires a configured publishing server.

## Try FEEL immediately

Extract the GitHub ZIP and open `index.html` in Chrome or Edge. To build an all-in-one offline studio file (optional, for developers with Node.js installed), run `node scripts/build-offline.cjs`. It embeds the editor, recipient renderer, imagery, fonts and brand intro.

The first-run guided tour explains presets, resizing, layers, styling, FEEL Cinema, Magic Moments, scratchbooks, stationery, reusable components, preview, quality checks and sharing. Reopen the searchable guide anytime from **Studio guide** (desktop), **Help** (mobile toolbar), or **Help** in creator Preview. These creator controls never appear in a shared recipient experience. Your existing drafts are retained where your browser and origin allow; back up projects as JSON before upgrading/moving files.

## v4.4 QA — one HTML sharing flow for every gift

- **Creator:** Share → Download HTML gift → attach the downloaded HTML as a document → copy and send the common FEEL Viewer message.
- **Recipient:** Save the received document to Downloads or Files → open the common Viewer website → select the file. No app, no install, no file association, no direct gift URL, no .feel attachment. Desktop and mobile use the same route.
- **Independent browser Viewer:** `feel-viewer/` is a recipient-only website with its own entry point and no editor interface. It imports the same model, renderer, preset artwork, fonts and brand as Studio. Both are deployed by one commit, with release fingerprints for shared scripts. No separate publishing action or credential is needed.
- **Privacy:** New gift HTML stores data only, not executable creator code. The Viewer extracts and validates only the FEEL archive, then renders using its trusted shared engine. Files are not uploaded. External media links make network requests when used; embed permissions apply. Password encryption is retained. Downloaded files cannot be revoked or forcibly expired.
- **Files:** Browser downloads are requested with an HTML filename. The operating system controls the destination and WhatsApp controls attachment availability. The recipient may have to explicitly save the document. A web page cannot automatically copy WhatsApp files into Downloads. File renaming is handled by reading the content, not the extension.
- **Limits:** No size-based choice of sharing method. This does not make file sizes unlimited: the existing 250 MiB project-media budget, 16 MiB metadata budget, file limits and device memory still apply. Base64 increases archive size by about one third. Actual GB support is not implemented or verified.
- **Compatibility:** The previous `viewer/` and `view.html` routes remain for already-shared legacy gifts. The new Viewer recognizes supported legacy FEEL HTML exports, including the v4.3 archive wrapper and older supported plain/encrypted HTML wrappers, without running their scripts. Unsupported HTML is rejected.
- **Testing:** From the root, run `node scripts/stamp-release.cjs --check` and `node --test tests/*.test.cjs`. Start a local static server or deploy the separate QA repo, then open Studio and `feel-viewer/` on desktop and mobile. Physical WhatsApp tests remain required.

## New in v4.2.2 — Authentic wax seals and compact scrolls

- Removed the built-in four-point sparkle motif throughout the editor, presets, effects, stationery and recipient experience. Five-point astronomical stars, hearts and other meaningful decorations remain; legacy decoration fields migrate without changing author-written messages.
- Four original pressed-wax stamp assets (heart, five-point star, rose, royal crest) replace the flat badges. Envelope wax colour remains editable. Opened royal scrolls default to no stamp; choose one in Message settings if desired.
- Royal scrolls start compact with a portrait minimum height and centered content. More writing expands the parchment vertically while keeping it between the rollers. Explicit alignment settings are respected.
- The gift review includes short, normal and long scrolls and a message stamp selector.

## New in v4.2.1 — Royal scroll proportions

- Royal parchment stays portrait-shaped for every message, with paper width constrained to the burgundy shaft between the gold finials. Long text grows vertically; the lower roller moves with the paper. The review includes short, normal and long examples.

## New in v4.2 — Gift interaction polish

- The keepsake artwork is contained in its own stage; the action sits outside that stage.
- Royal stationery on a letter or message envelope features a tied burgundy-and-gold scroll. The cord releases, the scroll progressively unrolls, and the message fades in. Scene-navigation envelopes are unchanged.
- Flat woven ribbon strips and the bow share the Box materials → Ribbon & bow colour, with individual cloth texture retained.
- New reasons flowers have seven messages by default. Select 1–12 in the Petals to reveal control; existing notes are preserved until explicitly changed.
- Flower-note opening now sequences the wax-seal envelope and paper-fold animation, with reduced-motion alternatives.
- Review the actual renderer in **FEEL-Gift-Review-v4.2.2.html**. Its device buttons, ribbon colour picker and petal count are for testing.

## New in v4.1 — Tactile gift repairs and canvas grouping

- Interactive bouquets use a contained, proportional artboard, gathered stem ends, and a new photographed kraft-paper cone and satin bow. All three arrangements and 1–12 flowers fit inside the object; existing stem controls and ready-made bouquets remain.
- Reasons flower has 15 realistic petals; pick any petal to reveal the next configured note. Picked petals detach. The number of notes no longer determines the physical flower silhouette.
- Journal opens around its spine and turns pages, with notes written on the two paper leaves. Jar uses a separate cap, pulled rolled note and progressive scroll reveal.
- Memory box uses fabric bow artwork and separately moving ribbon and lid. A normal Letter and gift envelope animate flap opening before the fold panels open. Scroll messages advance a cylindrical roll edge. Reduced-motion settings suppress the new animations.
- **Group:** Select an element, click Group above the canvas, tap or Shift-click more elements, then click Group again. Ungroup removes the shared membership without changing element positions. Both Simple and Studio support grouping. Locked group members protect the group against dragging apart. Existing individual resize and rotation controls remain individual.
- For a fast visual review, open the separately supplied **FEEL-Gift-Review-v4.1.html**. It uses the same recipient renderer and real presets, without opening the editor.

## New in v4.0 — Gifts, original artwork and adaptive layouts

### Create gifts in any format

- **Presets → Gifts**: choose A Bouquet Just for You, The Box of Little Things, A Botanical Letter or The Pocket Journal. Preview first, then use the design. A fourth Gifts format opens a standalone experience; switching formats preserves scene contents.
- **Elements → Gifts & keepsakes**: insert a living bouquet, memory box, layered bouquet or individual interactive keepsake into Canvas, Storybook or Cinema. Select it and edit **Content**. The message tab provides the existing paper materials, actual handwriting and signature uploads.
- **Living bouquet**: tap or pull a flower, open its envelope, read the letter, then fold and return. Each completed flower disappears. Reveal the final letter after every note, optionally allow skip, and choose how the gift continues. The flower-name list is an accessible alternative if stems overlap visually.
- **Memory box**: untie the ribbon, lift the lid, open individual keepsakes and return them. The final letter unlocks when keepsakes have been discovered; the creator can allow a shortcut. Reset to start again. Customize all object messages, prepared photos, dates, notes, object sequence, box/lining/ribbon colors, and final letter.
- **20 keepsake types**: photograph, little journal, postcard, pocket watch, constellation, map, coffee invitation, bottle, ticket, coupon, music record, reasons flower, reason jar, airplane, candle, locket, cake, balloons, keys and bracelet. Gestures also have click alternatives. The interactions are original FEEL implementations, not embeds or exact copies of another product. Upload your own authorized audio; no songs are bundled.
- **Three more Cinema presets**: The Unwrapping, Bloom Slowly and Pocketful of Stars. Each has a different opening composition, interactive gift, and finale. Timed scenes wait for gift completion rather than racing ahead while a recipient is opening a gift; Next remains available.

### Fine botanical art, character stickers, shapes and complete bouquets

40 additional original generated and packaged assets: 9 individual floral stems, 9 retro character-pair stickers, 16 miniature keepsake illustrations, and **6 complete bouquets** (red roses, sunflowers/daisies, lavender/peonies, blue hydrangeas, white orchids/lilies, wildflowers). Legacy artwork is preserved so previous projects remain compatible.

- **Elements → Sticker → Content → Choose a sticker**: choose from Fine botanical stems, Retro character companions, and Ready-made complete bouquets. Each is a separate image you can resize/rotate/layer, or give a click action. Use any complete bouquet as one image.
- **Elements → Layered bouquet**: choose a floral combination, adjust each stem's variety, scale, angle, offset and ordering, optionally enable wrapping. Layer it behind a paper letter, then add individual foreground flowers on top. Group layers to move them together. Preset A Botanical Letter demonstrates this.
- **Elements → Shape**: rectangle, rounded rectangle, circle, ellipse, heart, star, diamond, triangle, arch, blob, banner, wave, line and ring. Choose fill/gradient, stroke style, weight, blur, shadow and angle; resize, arrange and attach actions like any other layer.

### Mobile layout

In project Page settings → Layout (Studio), or Page settings → Mobile layout (Simple), choose one of:
- **Preserve desktop composition**: proportional positions, sizes and overlap.
- **Smart responsive arrangement**: reflow unrelated elements vertically, respect explicit groups and meaningful overlapping artwork, fit text and full-width backgrounds.
- **Independent**: keep a separately editable phone composition. Old hand-designed mobile presets retain their independent frames. A manual mobile move, resize or rotation automatically selects Independent.

A linked mobile arrangement updates when desktop geometry changes. Generating a new arrangement is undoable. The recipient switches at mobile viewport widths. Portrait and landscape, custom layout extremes, fonts, device/browser media permissions and deliberate layer overlap still require preview/testing.

### Controls and accessibility

Simple and Studio remain independent of format. Studio Appearance includes universal frame borders and applicable custom button geometry, colors and progress colors. Content exposes gift-specific materials, note paper, individual objects, images and messages. Native browser media controls are not fully themeable. The searchable guide and first-run tour include gifts, complete bouquets, mobile arrangement and publishing.

### Sharing and the 20 MB issue

- **Share → Download standalone HTML** exports the recipient only, with the built-in artwork actually referenced by the project and stationery texture assets; media is embedded. **Download GitHub Pages index.html** gives a deploy-ready file (use a separate public gift repository only if the content is safe to publish).
- **Direct link** is still intended for lightweight projects. The URL embeds the project snapshot; the old 160 KB media threshold remains to prevent unwieldy links.
- **Share → Publish hosted link (large media)** uses the optional publisher included in `publisher/`. It accepts snapshots up to 80 MiB (serialized size), gives unlisted short links, optional client-side password encryption, expiry and owner revocation. The dashboard shows approximate opens, not unique people. Local drafts remain offline. **No public publisher is automatically deployed.** See `publisher/README.md` before use. GitHub Pages cannot itself receive uploads or create stored projects.
- For sensitive letters/photos choose password encryption or offline transfer; even unlisted links can be forwarded. Never commit personal project backups or publisher data.

### Release verification

`node --test tests/*.cjs` exercises the model, backwards compatibility, 33 presets, 41 widget types, 80 art assets, deterministic mobile layout, 344 DOM-contract render cases (all scenes in desktop/mobile editor and recipient modes), gift sequences, all 20 keepsake types, and a local HTTP publisher with a valid 20 MiB synthetic WAV fixture and password encryption, stats and revocation. The test environment had no usable Chromium executable, so this release was **not visually browser-verified or physically device-tested**. The DOM harness does not simulate real CSS layout, native media playback, drag physics or Safari differences. Before committing, perform the browser checklist in `TESTING.md`.

## New in v3.3 — Easier editing and distinct Cinema designs

- Select Hold to open → Content → Customize button & progress colors, or choose Appearance directly. Change the round button fill, heart/text, border, progress fill and track independently of the surrounding element background. Scratch cards and other applicable custom controls have corresponding colours. Native browser media controls are not themeable. Enter HEX (#RRGGBB or #RGB) or RGB (e.g. rgb(35, 216, 173)), then Enter or Tab; use the picker or expandable swatches. Reset returns to the inherited style.
- On a layered canvas, eight double-arrow handles resize the selected element. Drag its upright rotation button for continuous rotation, click for 15° turns, or hold Shift while rotating for 15° increments. Duplicate or delete directly from the toolbar. Undo restores changes. Studio → Layout offers exact geometry/rotation, and mobile rotation is independent when mobile layouts are enabled. Rotation can intentionally extend artwork past the canvas; the recipient sees only what is inside the canvas boundary.
- Click-to-add looks for unoccupied space without taking away free positioning. For the soundtrack widget, use Content → Manage songs → Fit frame to songs after adding or removing tracks. This adjusts the selected frame, not surrounding layers; undo is available.
- Settings are grouped by context. Simple keeps Content, Appearance and Message controls focused; Studio exposes Design, Layout, Motion, Scene/Chapter, Entry and Messages at project level and full per-element tabs. Collapse sections, expand all, or search the current tab. Free, Grid and Snap are separate editing modes; Alt temporarily bypasses Snap. Controls keep the same underlying project state.
- Seven Cinema presets include the two existing films and five distinct additions: One Day, All Yours (celebration), The Space Between Words (apology), The Memory Reel (analog memory montage), A Thousand Little Stars (celestial), and Bloom, With Love (botanical). Each has a custom opening arrangement, independent mobile frames, original text, interactive finale and motion cues. Four of the five have timed, noninteractive interludes; the apology intentionally waits for the reader. The creator can adjust all timings or turn off automatic advance. No copyrighted music is included.
- The always-available Studio guide and searchable help explain custom control colours, selection handles, settings groups, and soundtrack fitting. Earlier projects and link snapshots remain supported. Run the model regression tests with `node --test tests/*.cjs`.

## Included from v3.2 — FEEL identity and opening experience

- The new angular, custom FEEL wordmark (concept 11) replaces the previous heart mark. A matching double-E favicon is used in the Studio, hosted recipient pages and newly generated standalone keepsakes. The vector master artwork is provided as `assets/feel-wordmark.svg` and `assets/feel-icon.svg`.
- Every fresh opening (including a refresh, a shared link or a QR code) starts with the FEEL logo, followed by **Emotions : FEEL : Expressed**. The logo enlarges into a brief cinematic transition. In normal conditions it takes about two seconds; a small Skip intro button or Escape dismisses it immediately. Reduced-motion mode shows a short static logo without the zoom.
- The Studio opens into the existing editor; a recipient link opens only the personalized experience, or its existing password/sound permission gate. The opening does not run on scene changes, saves, editing, switching Simple/Studio, or in-editor preview. Cinema timing starts as the reveal uncovers the experience, not while the logo is being displayed. A different snapshot link opened in the same viewer tab starts a new opening.
- Light and dark appearance are supported, using the Studio appearance preference for the editor and system preference for recipient pages. The intro has no third-party dependencies or audio, and a fail-safe prevents it from indefinitely blocking a slower load.
- No project data or share encoding changed. Existing hosted links pick up the new viewer when the GitHub Pages update is deployed. Previously downloaded HTML files retain their original branding; export them again to get the new intro.

## Included from v3.1 — Simple first, Studio whenever you need it

Two independent choices are at the top of the editor:

| Experience format | Simple editor | Studio editor |
| --- | --- | --- |
| Canvas | Change words, pictures, message paper, colours and effects; add or reorder common elements | Full coordinates, Free/Grid/Snap, layers, groups and Flow actions |
| Storybook | Edit chapters, letters, scrapbook pages and photos with focused content controls | Full chapter navigation, precision layout, layers, actions and branching |
| Cinema | Set when scenes advance and choose a ready-made entrance for a selected element | Full visual timeline, exact timing, track trim, motion, media and effects |

The editor mode is a local preference, not a setting in the shared experience. Switch freely without discarding content, styling, layouts, actions or timing. The format choice governs recipient presentation, and changing it preserves all existing scenes and cues; Cinema timing becomes active only when Cinema is selected. Existing projects using the old FEEL Cinema editor preference migrate to Studio, with Cinema available from the separate Format button. New visitors start in Simple.

- Simple keeps frequently used controls visible, groups optional appearance and atmospheric controls, and offers quick stationery selection. A few specialized widgets still have detailed content sections when necessary. Choose **Browse all** in Elements to access less common widgets, or select the **Open Studio controls** shortcut for full customization.
- Presets can be filtered by Canvas, Book or Cinema; start with a matching blank format. Selecting a preset creates a new editable project, and the previous project stays in local Projects.
- In Simple Cinema, select an element on your canvas or in Layers, then choose Always visible, Fade in at the start, Rise after 1.5 seconds, Fade in after 4 seconds, or Zoom in at the start. Any custom timing set in Studio remains intact unless you explicitly select a new timing preset. Set manual or delayed scene advance. Press **Open Studio timeline** to fine-tune all cues.
- Magic Design lets you specify Canvas, Storybook, Cinema or automatic format selection. The searchable guide and restartable guided tour cover the two selectors and both editing levels.
- Sharing and the recipient renderer are unchanged; no account, server, build installation or paid service is needed.

## Included from v3.0 — FEEL Cinema

One backward-compatible release, with the existing Canvas and Storybook editors, presets, message paper designs and sharing retained.

- **FEEL Cinema:** select Cinema from the format button, and choose Studio in the editor mode menu for the full timeline. The timeline lists each layer, including audio and video, plus atmosphere and wallpaper. Select a track, add timing, drag the range to move it or drag its edges to trim. Enter exact start/end seconds (0.1-second resolution, 0 end = scene end), entrance, exit, and animation duration. Set the scene length and optional auto-next duration (0 = manual). Minimize the timeline for more canvas room. Play timing is a silent layout/visibility scrub; use recipient Preview for full animations and media. The recipient can pause and resume; interaction pauses timing, and reduced-motion preference shows content without timed entrances or automatic chapter changes. Timed media starts when its cue is active subject to browser permission; an explicit end stops playback. Untimed audio can still continue between chapters. This is a scene scheduler, not a waveform/sample editor or a video export tool.
- **Six Magic Moments:** Elements → Magic moments. Bloom into love, photograph to memory, light a wish, open my heart, catch a little star, and unwrap a surprise. Customize the art, floral sticker, label, secret text, animation duration, accent and optional celebration. Each opens the selected message stationery and can trigger a Flow completion event.
- **Interactive scratchbook:** Elements → Interactive scratchbook. Add up to twelve pages, each with a hidden message, optional picture, paper style and tap/swipe opening (tear, peel, unfold, turn, scratch-style wipe). Readers reveal pages at their own pace; a completion trigger runs after all pages are discovered. For actual brush-away scratching, use the existing Scratch card widget.
- **Your real handwriting and signature:** Message tab → turn off inherited stationery for an individual element if necessary → Your real handwriting / Your real signature. Upload PNG, WebP, JPEG or other supported pictures. Display the scan beside typed text or instead of typed text; give it a text alternative. Signature width and description are adjustable. A transparent signature image gives a natural look. No handwriting recognition, font creation, or biometric verification is performed.
- **My components:** select one element, or check several layers in Layers, then Save selected as component. Add saved designs to an existing scene from Elements / Layers → My components. The library is local IndexedDB; export/import component JSON for portable backups. Captured frames, assets, messages, internal element links, flow rules and cues are retained; destinations outside the selection are intentionally detached. New instance IDs avoid collisions. Recurring components are independent copies, not live-linked instances. Theme-dependent styling follows the destination project.
- **Publishing quality check:** Share → Run publishing quality check (also available from recipient Preview). Flags missing/unsupported media references, invalid actions, potentially too-small frames, likely text overlaps, desktop/mobile overflow, late timing, and share size. Jump to a flagged scene or layer. Checks are advisory and do not modify your design. Intentional layering and scrollable content may be warned about, and remote image/audio/video URLs are not verified for reachability or permissions.
- **A Film of Little Secrets:** an original four-chapter editable example containing timed photos and text, a celestial wish, a blooming rose and a four-page scratchbook. Includes independent mobile layouts. No songs are bundled; use authorized uploads or direct media links.

The original 26 complete presets, 36 original element types, 17 stationery styles, 18 original floral stickers, 24 atmosphere effects, local Magic Design, and prior sharing/export options remain available, alongside the v4.0 additions.

### Existing GitHub users: one update

1. Back up valuable drafts with Projects → Export JSON (do not add private backups to a public repository).
2. Only after private candidate testing and backup, extract the **v4.3 GitHub ZIP** into the **existing cloned repository folder**, replacing matching files. Keep your hidden .git directory, and ensure the root contains index.html and view.html (do not nest files inside an extra folder).
3. From PowerShell opened in that repository, run:

    git status
    git add -A
    git commit -m "Upgrade FEEL Studio to v4.3"
    git push origin main

4. Allow GitHub Pages to rebuild, then hard-refresh with Ctrl+F5. Existing links remain snapshots and can still open using the upgraded viewer. Update the creator and viewer together. GitHub Pages has no upload server; direct links encode the snapshot, and large projects use standalone HTML or a separately configured hosted publisher. Browser-side HTML, CSS, and JavaScript are viewable even if the repository itself is private.

## Included from v2.3 — stationery, cinema and Magic Design

- **Magic Design**: choose Presets → Magic Design and describe a website in plain language. The local rule-based wizard selects a complete editable Canvas, Storybook or Cinema, matches emotion/style keywords and applies stationery, colours and effects. Supply names, title, occasion and your own message. Preview the proposed project, then choose Use this design; the previous draft remains in Projects. It is not a generative AI model and does not invent new assets, reproduce arbitrary websites or create bespoke copy. No network service, AI account or external API is required.
- **Cinematic playback**: Choose Cinema from the format menu. In Page settings → Design, customize staged scene entrances, slow photo camera glide and optional film-style borders. Set each scene's automatic duration (0 = manual, up to 120 seconds). The default is manual; the opening envelope still has to be tapped. Timers pause during direct interaction and modal reading or while the tab is hidden; use Resume to continue. Reduced-motion preferences disable automatic timing and cinematic motion. The new four-scene The Little Film preset demonstrates two timed chapters and a final interactive letter. This is an interactive site, not an MP4 video editor.
- **17 stationery choices** (16 curated styles + a custom-artwork option). New: Ribbon & scrapbook, Vintage desk letter, Spiral notebook, Torn paper note, Peeled paper reveal, Ripped kraft window, Crinkled white paper, and Hand-cut label. The paper is composed from textures, edges, shadows and flexible text, not a screenshot of completed handwriting. Choose your own paper with an uploaded blank image or direct image URL, fit, sheet shape, left/right/top/bottom writing margins, and readability wash. Text grows with longer messages; image cropping may change, so preview on desktop and mobile.
- **Interactive flowers**: choose a flower sticker and set Flower behavior in Content. No extra action means decoration; Open a message turns it into a clickable, keyboard-accessible object, with its own Message stationery. Other actions include navigate, reveal, animate and play media.
- **24 magical atmosphere effects**: rose, cherry-blossom and ivory falling petals, fine cinematic dust, bokeh, embers, mist and light leaks are added; the older blossom effect uses individual petal forms rather than repeated botanical stickers. Adjust speed, density, depth, size, opacity and position. Petals respect optional custom colour. The editor and viewer use the revised FEEL wordmark and double-E favicon introduced in v3.2.
- Old projects keep manual timing unless cinematic mode is enabled. The updated Blossom appearance deliberately changes from full flower stickers to individual petals. Sample photos/text remain editable; no songs are bundled.

## Storybook format

- In Presets, choose the Book filter, then preview a preset before applying it. Letters Across the Miles has six chapters; A Day Worth Keeping has four. Five additional original story presets explore open-when letters, botanical gratitude, a proposal, comfort and an apology. Each can be edited freely with the same layer and positioning controls as Canvas Studio.
- The Format button opens chapter controls and switches the experience format without deleting content. Configure labels, progress, chapter order and an optional envelope gate. Preview independently from the beginning or select any chapter, in desktop and mobile modes.
- Open Elements → Botanical stickers to choose from eighteen transparent botanical illustrations. Resize, rotate, layer, animate or replace each sticker with your own image. Page Design also includes twenty-four magical effects and an optional custom effect colour.
- Scratch reveals now fade gradually; configure the reveal duration (250–1800 ms) and choose an inline reveal or an animated dialog. Reduced-motion settings are respected.
- Add your own song and artist details plus authorized track links to soundtrack cards. The cassette design and cards do not supply copyrighted audio or stream automatically. Audio and Video elements retain the Play on click / Always play settings.

## Message stationery and personalisation (introduced v2.2)

- In Page settings → **Messages**, pick the default design for message actions. Choose Classic message, Cotton letter, Royal scroll, Crumpled / Folded keepsake, Rose stationery, Handwritten journal, Air-mail postcard or Midnight letter. The default for old projects without a stored style is Cotton letter; choose Classic message to restore the former plain message box.
- Select any element and open **Message** to override the project stationery. Choose a paper style, custom ink or paper tint, handwriting, desktop/mobile text size, text alignment, heading, signature, wax seal, opening animation and duration. Preview the actual message from this panel. The paper resizes to its text rather than forcing text into a fixed image. Long modal letters scroll; full-page papers may need a larger canvas frame.
- The new Personal stationery element places a readable letter directly on a scene. Open when letters lets you add up to 12 independently named envelopes and messages; Secret bouquet lets recipients tap flowers to reveal notes and unlock the final message. Flow supports completion triggers and per-rule stationery styles.
- Use **Personalize names & occasion** in Page settings or Format. Set the recipient, sender, nickname, occasion and date once, then copy placeholders into any heading, label or message: `{{recipient}}`, `{{sender}}`, `{{nickname}}`, `{{occasion}}`, `{{date}}`. Only displayed text is personalized; URLs and media references are not modified.
- More ambient effects: floating ribbons, golden dust, hearts and stars, soft rain, aurora glow. Adjustable density, speed, depth, size, opacity, colour and reduced motion are retained.
- Studio now keeps panel scroll when editing the same element, has quick blank canvas/story buttons, format search, and direct stationery previews. Existing drafts and share snapshot schema are migrated when opened.

## Creator workflow

1. Choose Canvas, Storybook or Cinema using the format button. Start in **Simple** for focused content and style, or choose **Studio** for precise placement, actions and the full Cinema timeline. Open **Presets** to choose a ready-to-edit layered composition, or create a blank format. Apply the 12 emotion themes separately.
2. In **Elements**, click or drag any widget onto the canvas. In free canvas, drag to move, and pull any of eight handles to resize. Hold Shift on a corner to keep the aspect ratio. The **Position** tab offers exact X/Y/width/height values, alignment, duplicate, lock, and stacking. Arrow keys move by one pixel (one grid cell in Snap); Shift increases the step and Alt bypasses snap.
3. Use **Layers** to select overlapping items, move one forward/backward, lock or hide. Check multiple layers and choose Group to move them together. Add a heading over a photo or use the Photo widget's built-in text overlay, shading, crop and fit controls.
4. In **Page settings → Design**, choose canvas dimensions, choose Free (no guides, no snap), Grid (guides only), or Snap (guides and cell-aligned movement). Alt temporarily bypasses snap. Set grid spacing separately. Every scene can have a different size. Select Mobile to edit its own frames and font sizes; regenerate the mobile layout in Page settings. Free-canvas layouts preserve positions and scale proportionally to the viewport; choose centered stack, top-aligned stack or flow for responsive reflow instead. If an element's content exceeds its frame, resize it or reduce its font size.
5. Adjust each widget's content, visual style and actions. Use **Style** to set motion duration, travel depth and delay. Page Design controls live wallpapers (animated GIF/WebP or looping muted video, plus simulated pan/zoom/float), magical effect speed, density, depth, size, opacity, position, and scene transition speed. External media URLs must be direct links to compatible files.
6. Create/duplicate/reorder scenes. Open **Flow** to see scene connections and add event/action rules without code. Set a button's action to navigate to another scene. For a nested secret inside a letter, set the clickable phrase and action in its Content tab (the phrase must occur in the letter).
7. In an Audio or Video widget, choose **Play on click** or **Always play**. Configure volume, loop, initial mute, playback controls and (for audio) continuity across scenes. In Actions, link a separate element to Play media. Automatic media and live video wallpapers show a permission screen before revealing the page. Customize it via Page settings → Entry; choose Enter with sound or Continue without sound. Later recipients can mute or enable sound via the sound control. Detailed playback controls can be hidden; a minimal play/pause button remains.
8. Use **Preview** to interact with the recipient experience, switch desktop/mobile, and check text readability and scene interactions. System, light and dark studio modes are independent of the recipient theme.
9. Record a voice note from an audio widget if your browser supports microphone recording. New uploads and exports preserve original image bytes; the former lossy upload optimization is removed. Save a JSON backup in Projects. **Share** gives a link snapshot when hosted on GitHub Pages, or download the self-contained recipient HTML.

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

- 21 distinct, complete compositions: The Love Note, Birthday Carnival, The Night Sky, The Memory Archive, A Garden of Thanks, One Beautiful Question, A Quiet Beginning, Across the Distance, The Good Days, A Brighter Tomorrow, A Place to Breathe, The Next Chapter, Letters Across the Miles, A Day Worth Keeping, Open When You Need Me, A Garden of Little Reasons, One Little Forever, A Quiet Place Together, Words I Owe You, The Little Film and A Film of Little Secrets.
- 12 emotion palettes, 18 original generated photos and magical images, plus 18 transparent botanical stickers and four original paper textures.
- 36 widgets, including animated envelopes, Polaroids, editable reasons lists, soundtrack cards, botanical stickers, personal stationery, open-when collections, secret bouquets, constellation, scratch-to-reveal, press-and-hold, carousel, photo puzzle and time capsule.
- Studio/Simple views, independently editable desktop/mobile layouts, true Free/Grid/Snap, layer grouping, categorized collapsible settings, and searchable presets.
- Flow story map and event/action rule editor, branching choices, confetti, reveal, custom messages, media playback and external links.
- Voice recording, lossless portable gift optimization, password-protected links and HTML, locally generated QR and recipient keepsakes.

All sample text is editable. Bundled fonts include their SIL Open Font License notices. The bundled QR encoder retains its original license notices.

## Project structure

- `index.html`, `studio.css`, `studio.js`: creator UI, tour, persistence, controls, export
- `model.js`: project schema, templates, element geometry, normalization and share encoding
- `renderer.js`: shared screen renderer, interactions, motion and layout
- `view.html`, `view.js`: recipient viewer
- `assets/`: photos, fonts, licenses, brand module and vector logo artwork
- `tests/model.test.cjs`, `tests/brand.test.cjs`: dependency-free unit and opening/export regression tests
- `scripts/build-offline.cjs`: standalone editor builder
- `scripts/build-story-preview.cjs`: standalone Storybook example builder
- `scripts/build-stationery-preview.cjs`: standalone interactive stationery collection

Optional development (Node.js only): `node --test tests/*.test.cjs`; `node scripts/build-offline.cjs`. No runtime dependency install.
