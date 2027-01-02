# FEEL v4.4.3 — Release candidate

## Changes
- Living bouquet: back paper, nested stem layer, front paper fold and ribbon render independently. Stems converge at the mouth and are clipped to the wrapper's silhouette. All native flower cutouts, colour controls, three arrangements, note reveals and unwrapped bouquets remain available.
- Delete from any scene thumbnail in all four modes. A confirmation dialog supports cancellation; Undo restores the deleted scene and its links. The last scene cannot be deleted. Links and flow rules targeting removed scenes/widgets are cleared.
- Thumbnail delete target is always visible (including touch), with a labelled 44 px control. Both normal and Studio levels share this control.
- Branding banner, bouquet arrangements and keepsake artwork in the README; prior documentation retained in RELEASE-HISTORY.md.
- Shared Studio/Viewer assets have identical cache fingerprints. When hosted, sharing uses the current deployment's Viewer; offline Studio now defaults to the official Viewer.

## Verification
- Full Node test suite, including new release regression tests.
- 344 complete preset/scene/device/editor-mode DOM render cases.
- 288 bouquet geometry cases (1–12 stems, 3 arrangements, desktop/mobile, wrapped/unwrapped, normal/extreme settings) containing 1,872 bounded stem positions.
- 14 additional wrapped-bouquet layering checks (seven flower combinations at both device layouts).
- Actual editor handlers exercised in the DOM harness: thumbnail delete, cancel, confirm, scene selection, Undo, last-slide protection. Model links and flow rules checked across four formats.
- Seven raster composition previews generated from the actual renderer's stem geometry and flower artwork, for visual inspection.
- Standalone review script parsed and executed in the DOM harness, including flower count, wrap and device switches.
- Existing HTML package, encryption, lossless media, and Viewer regression tests retained. User previously confirmed mobile opening of a 46.14 MB New Year file, correct password acceptance and incorrect password rejection.

## Remaining physical-browser check
A physical browser executable is unavailable in the local test environment. Geometry and DOM checks are not real CSS layout screenshots or a guarantee across all devices. Before production, open the standalone review on desktop and phone; tap flowers, check stems inside wrapping, change arrangement and wrap, finish the final letter. Deploy to QA; add a slide in all modes, delete (cancel, confirm and undo), change to mobile, and test Viewer with an existing HTML gift. Verify both QA and production Viewer URLs after promotion.

Do not archive/disable the official repository itself: retain its history and tag the old stable commit before promoting this candidate. No remote repository has been modified by preparing this package.
