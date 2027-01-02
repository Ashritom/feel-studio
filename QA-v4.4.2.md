# FEEL v4.4.2 QA — keepsake artwork and control audit

This is a patch of the QA release only. No production repository or live deployment was modified.

## Ticket and coupon
The native vintage ticket image is 315 × 311 pixels. The visible paper occupies approximately x=22–304 and y=71–246, with its perforation at x=236. The old ticket wrapper independently used object-fit: contain and percentage-positioned text/clip masks, so the text and cut drifted when the wrapper and image had different aspect ratios. The new 294 × 190 paper crop starts at (16,63). Both ticket halves, the printed area, and the seam share this coordinate system. The seam aligns at 74.83% of the cropped width. The print area is bounded to the interior with margins; its fonts size from the artwork rather than the viewport. Long labels and notes get a two-line ink preview; the full title remains in the heading and the complete note is retained below the torn ticket. No user text is discarded.

## Additional audit findings and fixes
- Carry chosen control radius, padding, font size, fill, ink and border into gift dialogs as well as the preview card. Auto-contrast applies to the selected fill when explicit ink is absent. Navigation header stays usable even at very large customized action sizes.
- Keep legacy photo/postcard artwork inside dedicated image boxes, with postcard stamp within the paper border. Separate artwork from the action controls.
- Split the actual cork from the message bottle artwork instead of overlaying a duplicate decorative cork; reveal a parchment scroll after pulling it.
- Fit locket, map and two coffee cups to both width and height, especially in short landscape viewports. Map route and folds share the native map aspect ratio.
- Clamp the modal inside short viewports, let long text wrap, ensure hidden actions stay hidden, and remove redundant completed-stage keyboard focus. Hide released balloons with system reduced motion too.
- Retain all prior candle, plane and constellation corrections and the immutable preset workflow.
- The updated standalone developer review includes all 20 keepsake kinds plus two long-content ticket/coupon fixtures with customized controls.

## Tests and scope
- Existing 158 tests plus 46 new audit tests: 204 total, all passing.
- 40 full standalone flows: each of all 20 keepsake kinds in desktop and phone mode, with customized controls, completion, returning, replay and close.
- All 20 kinds inside memory boxes in both device modes, including the final-letter gate, completion and reset.
- Ticket print area, paper crop, seam, text retention, and fitting at five stage sizes.
- Exact cork separation, bounded legacy art, short viewport and reduced motion contracts.
- 656 render/style checks: 41 widgets × four formats × two device modes × editor/recipient.
- Existing model, export, encrypted gift and HTML Viewer tests still run with the shared release check.
- The available test harness checks DOM behavior and mathematical bounds, not actual rendered browser pixels. A local Chromium binary is unavailable; the desktop/mobile visual check of this new revision is still pending. The optional Chromium script now checks the 22 review cards at four viewport sizes, including actual bounding rectangles and button reachability. Run it after installing Playwright and Chromium, as documented in the script. The developer review can be opened directly on a laptop before pushing.
