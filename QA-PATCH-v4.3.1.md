# FEEL Studio 4.3.1 QA release candidate

This is a QA-only patch for the separate feel-studio-qa repository. Do not deploy to the production feel-studio repository until physical-device testing and visual acceptance are finished.

## Changes
- Recognized official YouTube watch, Shorts, live, short links and standard playlists, Vimeo, Spotify, SoundCloud, and Dailymotion URLs containing a valid official Player ID. The reported YouTube-generated RD Mix opens its initial video; the personalized mix itself is not guaranteed embeddable. Video is rendered inside its assigned element; unsupported sites report a reason and can open at source. Streaming services require internet and may limit embedding, autoplay, controls, previews, or sign-in. Local HTML may not provide the HTTP referrer a streaming service requires. Embedded video cannot be used as wallpaper.
- Direct media retains existing playback and lossless packaging. Recognized soundtrack tracks open in-place. Streaming players may require their own play controls; finished events and background continuous audio are native-media features, not guaranteed for provider iframes.
- Candle unlit initially, independent realistic flame. Birthday candle uses a separate flame that extinguishes. 11:11 watch has real editable-object motion and a live elapsed-time counter. Locket opens to a photo. Plane travels 3.4 seconds before revealing folded stationery (reduced-motion mode skips movement). Coffee cups meet and reveal an invitation. Map folds open and illustrates the user's From/To journey. Ticket/coupon tears. Balloons release individually. Royal lock/key cutouts animate. Vinyl player reveals the supplied music. Bracelet is visible on the card, with editable letters and bead colours.
- Keepsake artwork and action controls have independent layout areas; focused cards use more viewport space. Extremely small cards or very long content can still need scrolling.
- Dark-mode share file summary now uses active theme colors.
- Sharing checks the real HTML export size: direct link if appropriate, otherwise standalone HTML at or below 8 MiB when the package is eligible, otherwise portable .feel with Viewer instructions. That conservative limit is not a guarantee every messaging app permits HTML attachments. Small HTML can be downloaded/shared as a file, no Viewer required; use the Viewer fallback if the messaging app blocks HTML. Streaming links require internet even in HTML or portable gift.
- Viewer cache generation 4.3.1. Existing gift format unchanged. Old standalone HTML exports do not auto-update; regenerate them for fixes.

## Testing
Run from the repository root: `node --test tests/*.test.cjs`.
Generate the separate actual-renderer review page: `node scripts/build-keepsake-qa.cjs /path/to/review.html`.
All 143 automated tests passed. Tests cover URL parsing, DOM state, playback gating/cleanup, share selection, password and archival handling, asset inclusion, interaction results, reduced motion, and previous features. DOM tests are not full CSS layout or real third-party playback tests.
The local Chromium launcher is missing its executable, so real visual layout and device-specific native sharing must be tested after the QA site is updated. No WhatsApp session accessed. No production repository changed.
