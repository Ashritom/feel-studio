# FEEL v4.4.1 QA — interaction alignment and pristine presets

This is an incremental patch for the **feel-studio-qa** repository only. Production is not changed.

## Corrections
- The base flame's inherited `top` previously overrode the wick-relative `bottom`. Both candle illustrations now anchor their flame at the measured wick coordinates; flicker and extinguish keep the lower edge anchored. The cake smoke also rises from the wick.
- The paper plane now flies for 3.4 seconds along a responsive elliptical path, with heading calculated from the trajectory tangent in screen pixels, corrected for the artwork's inherent angle. It stays within the artwork stage, and the folded message appears only after the flight. Reduced-motion mode skips flight.
- The keepsake-style constellation now has a dedicated bounded chart, a separate row of star controls, a separate action and a live note panel. Each star may be connected individually; connected stars light and draw a line on the chart. The note reveals without an unrelated paper modal. The action changes to return when all configured stars have been connected.
- Presets are immutable starting points. Choose **Presets → A Bouquet Just for You → Start fresh from preset** to restore the first listed template as a new project (or choose The Love Note for the default starter). Existing saved drafts remain intact. In preview, **Start again** starts the recipient interaction from the beginning and disposes the prior renderer.

## Verification
- Regression tests include both flame anchors; paper-plane tangent and bounds at 80 sampled frames in four different stage ratios; 1, 3, 7 and 12 constellation notes in desktop/mobile mode; and original-template regeneration after trial edits.
- The local Chromium launcher is present but its browser executable is missing, so actual visual/browser execution of this candidate is **not yet verified**. See the generated standalone developer review for an immediate desktop visual check, or run the optional Chromium regression:
  ```sh
  npm install --no-save --no-package-lock playwright@1.62.1
  npx playwright install chromium
  node scripts/browser-keepsake-qa.cjs
  ```
  The test uses the real interaction review and checks bounding rectangles, click targets, and directional flight at four viewport sizes. It is not a production runtime dependency or deployment gate.
- Confirm updated Studio and Viewer fingerprints match before deployment; the existing GitHub Actions shared-release workflow performs the full Node suite.
- After GitHub Pages finishes deploying, open the QA Studio and QA Viewer. Verify on a real mobile browser as well. No WhatsApp/device-specific claims are made.
