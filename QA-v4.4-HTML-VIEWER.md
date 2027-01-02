# FEEL v4.4 QA — browser-only HTML delivery

## Architecture
The new recipient-only entry point is `feel-viewer/index.html`. The Studio and the independent Viewer website live in the same GitHub Pages repository, at different URLs. This is intentional: both directly import the exact same renderer, model, presets, fonts, encryption and HTML transport, so a single GitHub push updates both. No second repository, token or manual synchronization. The fingerprint script updates both entry points together and CI checks for drift. GitHub Pages/browser cache propagation can still take time; an already-open page does not hot-reload.

## Sender and recipient
1. Studio Share always creates one HTML gift file, irrespective of size. Tap Download HTML gift; check browser Downloads. Attach the saved HTML as a WhatsApp document, then send the common Viewer message/link. Optional password is sent separately.
2. Recipient saves the document from chat to a folder available in the system file picker. Open the common Viewer website and tap Select gift. The same process works in desktop browsers; drag/drop is optional. No Viewer installation, no extra file, no per-gift hosting, no .feel file or QR/direct gift URL for new sharing.
3. The HTML is a real HTML document with a non-executable FEEL data envelope. Opening it normally displays the link to the Viewer rather than running the experience. The Viewer reads the data from the selected local file, checks the archive integrity, decrypts password-protected gifts if needed, normalizes the project and renders with the trusted shared engine. Renamed .bin files are accepted only when their content is recognized. Older supported plain, encrypted and archived FEEL HTML formats are extracted without executing the embedded scripts.
4. The Viewer itself is web-only. It does not register a service worker, install prompt or custom MIME association; a new path avoids the old installed Viewer cache. Previously shared legacy links and .feel gifts remain available via the old route; not offered in new Share.
5. Imported files are not uploaded, and no recipient analytics or tracking was added. User-supplied external media may make network requests and require internet/provider permission. The data-only HTML contains original media bytes, not lower quality re-encodes.

## Boundaries
A browser cannot guarantee where a downloaded file is saved, move a WhatsApp attachment into Downloads, or bypass OS file visibility. If the recipient cannot see a document, manually Save to Files or Downloads as supported; this must be tested on their actual device. The HTML-only policy has no size-based route switching, but the existing FEEL media budget is 250 MiB (16 MiB project metadata; base64 increases file size about 33%). Arbitrary GB-sized files are NOT supported or proven. Device memory, browser and messaging-platform limits also apply. Viewer reads/encodes archive data in chunks to avoid constructing one enormous base64 string; current model and archive still require memory for media and integrity checks. The web site must be reachable to open a new browsing session. No real expiry/revocation for saved gifts.

## Verification
- 154/154 automated tests passed locally. Previous model, renderer, publisher, encryption and legacy Viewer regressions retained. Superseded sharing UI tests replaced with HTML-only contract checks.
- All 33 presets and 172 desktop/mobile scene render cases exercised through HTML export, parse, archive open and the existing DOM renderer harness.
- 0, 1 KiB, 471 KiB, 5 MiB, 20 MiB synthetic embedded media tested through Studio Share; separate 50 MiB synthetic payload round-trip passed (69,921,623 HTML bytes). Test media bytes verify exact preservation and transfer, not audio decoding.
- Missing/renamed extensions, stale password generation, encrypted and legacy HTML, corruption/truncation, recoverable close/reopen, rejecting arbitrary HTML, no script execution, shared release fingerprint, local HTTP resource routes, oversized-file rejection, cache fingerprint agreement, and offline Studio script parse checked.
- Real Chromium executable is missing in the local test environment; an attempted cloud Chrome connection to the local QA server also failed. Browser/OS/WhatsApp interactions and actual third-party playback are NOT verified by these DOM and local HTTP tests. The QA repository has not been modified or pushed. No production deployment.

## Physical device acceptance (must pass before production)
- In QA Studio export a tiny gift, 471 KB gift, and a representative 20 MB gift. Verify files appear in sender Downloads.
- Share the actual HTML documents with the common QA Viewer link in WhatsApp. On Android and iOS separately, save attachment to a folder visible in the picker, select in browser Viewer, and exercise interactions/media. Try an old HTML gift, renamed .bin and password-protected gift.
- Open a gift in a desktop browser using exactly the same method.
- Reopen after a QA release to check both Studio/Viewer fingerprint versions and fresh renderer assets. Do not claim completion until these real-device tests pass.
- QA link: https://ashritom.github.io/feel-studio-qa/feel-viewer/
