# FEEL verification history

For v4.3 release candidate and its additional tests, see **TESTING-v4.3.md**. The v4.2.2 baseline below is retained for regression context.

# FEEL 4.2.2 release verification

## Automated
From root: `node --test tests/*.cjs`. No npm dependencies required; Node 20+ recommended. Syntax-check `model.js`, `renderer.js`, `studio.js`, `view.js`, and `publisher/server.cjs`.

The DOM-contract renderer harness checks 344 combinations of preset scene, device geometry and editor/recipient state. It also drives the living bouquet, full box, all 20 keepsakes, shapes, and export-sensitive asset references. HTTP tests use a synthetic 20 MiB WAV fixture. The runner **does not render real CSS**, simulate native browser drag or verify screen readers. The Chromium executable was unavailable in the development environment and the separate cloud browser could not reach the local server. No real-browser pass is claimed. The 4.1 automated suite adds checks for 288 bouquet configurations (1,872 rotated stems), real petal picking, journal leaf/cover state, separate jar lid and scroll state, fabric bow and floating lid, paper fold state, multi-select, and grouping merges. The default bouquet was manually inspected as a raster composition of the actual positioned flower assets (not a browser screenshot).

The 4.2 suite additionally checks the delayed cord-release / royal unroll sequence, both ornate rollers, 1/7/12 petal messages, the separate keepsake preview and action, the three ribbon fabric components, and the two-stage bouquet envelope opening. 83 tests pass. The preview now exposes a ribbon & bow colour picker and a selectable petal count.

The 4.2.1 suite additionally checks the fixed-width portrait channel, full-width rollers, expansion from zero to full paper height, six width calculations, and short, normal, and long messages across both device modes. All 84 tests pass. The DOM harness and CSS assertions do not replace a browser visual test.

The 4.2.2 suite checks all 17 stationery styles with six stamp settings (102 DOM cases), legacy decorative-symbol migration, the source-glyph audit, and compact scroll geometry and vertical centering. All 88 automated tests pass. The asset contact sheet was visually inspected; this does not substitute for a real-browser layout check.

## Real-browser checklist before GitHub update
0. Open the separately supplied FEEL-Gift-Review-v4.2.2.html in Chrome/Edge. Switch between Desktop, Phone and Small phone. Inspect each actual gift, including intermediate animation frames; Restart clears state. Test grouping in the full editor. Check the journal button remains visible, set the ribbon colour to several bright and dark tones, test 1/7/12 petals, and watch the royal cord release followed by the scroll unrolling. Check all three royal scroll lengths and widths and ensure both gold end caps extend beyond the parchment, the very short example is compact and centered, and the long example grows vertically. Try each pressed stamp and check that the default royal scroll has no stamp.
1. Open index.html or the all-in-one offline Studio. Check FEEL intro, Skip intro, first-use tour and always-available Help.
2. Open an old project backup from 3.3 and a new project. Verify existing layers, media, colors and navigation.
3. Choose Presets → Gifts → A Bouquet Just for You. Preview desktop and mobile; tap and drag stems, open a note, fold, check progress and final letter. Change individual stem variety, scale, rotation and offset.
4. Use a standalone Memory Box. Untie, lift lid, open each object, return, unlock final, reset. Disable skip and verify the final stays locked. In Studio change box/lid/lining/ribbon colors. Try each keepsake from the library.
5. Choose Sticker → Ready-made complete bouquets, insert one, move and resize it; add a separate stem in front of a paper layer. Group layers and rotate. Try Shapes with gradient, outline, click action and transparency.
6. Try Canvas, Storybook, Cinema and Gifts, switching Simple and Studio throughout. Check the three new Cinema presets, timed scene controls, gift completion advancement and manual Next.
7. Use Free, Grid and Snap. Drag, use every resize edge/corner, rotate, duplicate, delete/undo, lock and use grouping on a desktop and touchscreen. Test HEX/RGB entry, picker, swatches, per-element backgrounds and control colors.
8. Create a crowded scene. Compare Preserve, Smart responsive, Independent. Drag on mobile and confirm independent coordinates are preserved; undo. Try portrait and landscape, 320/390/430px phone widths, 768px tablet, 1366px desktop. Scroll through long content. Check no accidental clipping/crowding. Preview physically on Android Chrome and iOS Safari if available.
9. Upload authorized images, GIF/video and sound; confirm click-to-play and always-play entry permission. Browser policies differ. Export standalone HTML and open it independently; export password-protected HTML and check correct/wrong passwords. Use both direct lightweight link and manual Pages index.html.
10. If configuring hosted publishing, start server locally, upload a large test (not personal content), open link in new tab, check expiry/analytics/revocation. For remote sharing verify HTTPS host and a second device; do not publish real personal content to a test server.

Report browser/device-specific issues rather than treating a passing data-model test as proof of visual perfection.
