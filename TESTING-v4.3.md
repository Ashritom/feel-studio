# FEEL v4.3 — Release candidate verification

## Status
Implementation isolated from the user’s live GitHub and from the original v4.2.2 archive. **122 automated tests passed, 0 failed** in Node v24.24.0, including all 88 existing regression tests and 34 additional tests. Real-browser release gate remains OPEN: the available Chromium launcher points to a missing browser binary, and the separate cloud browser returned connection refused when accessing the local HTTP server. WhatsApp, physical Android/iPhone, OS default file associations and native share menus could not be exercised here. No real-device pass or universal one-click claim is made.

## Test coverage
| Area | Verified behavior |
|---|---|
| Baseline | All 88 retained; original archive SHA-256 4f6fa62b8573f155da9a658b74070376cde735e3126f6ae34c422a0702600ded |
| Original renderer | 344 preset/scene/device/editor-recipient DOM cases, 288 bouquet configurations, all keepsakes, stationery, scrolls, interactions, geometry and branding covered by existing test suite |
| Portable packaging | All 33 presets exact structural round trip; 172 portable recipient scene renders across desktop/mobile DOM modes; original media bytes, duplicate elimination, binary size, 20 MiB synthetic valid WAV and 50 MiB opaque binary video-labeled fixture (not playable video) |
| Encryption/integrity | Correct, incorrect, empty and short passwords; fresh salt/IV; encrypted title absent; plain checksum, ciphertext/header tampering, malformed metadata, unsafe MIME, truncated/trailing payload, excessive depth/expanded media and future reader rejection |
| Sharing UI | Small→direct/QR constraints; large→.feel; unsupported combined sharing→two clear actions; file-only share, failed native sharing, password edits invalidate prior link, mocked install/launch state |
| Viewer | Picker, modeled OS launchQueue and installed detection, protected direct link, wrong/right passwords, corrupt/wrong file recovery, share handoff, one update prompt and modeled resume, brand ready, new direct URLs |
| PWA | Manifest extension/MIME allowlist, scope excludes Studio, icon dimensions, simulated Cache API pre-cache/offline, simulated POST share target redirects and rejection; real service-worker lifecycle/installation remains unverified |
| Standalone | Generated HTML scripts parse, binary archive occurs once, private title absent, actual unencrypted bouquet renderer runs in DOM harness, original 4.2.2 legacy export tests preserved |
| HTTP | Local publisher routes serve new assets, viewer, MIME manifest, old viewer; private files not served by optional publisher; synthetic hosted gift encrypted transfer/revocation and deterministic server-clock expiry |
| Large files | The 20 MiB WAV was transferred exactly; encryption and round-trip passed. 50 MiB synthetic bytes round-tripped, no transcoding. Device memory limits still apply. |

The DOM harness checks JS execution/state, not browser layout, native permissions, touch gestures, file associations or actual media playback.

## Commands

```
node --test tests/*.cjs
node --check gift-package.js
node --check gift-export.js
node --check gift-sharing.js
node --check studio.js
node --check viewer/viewer.js
node --check viewer/sw.js
node --check viewer/transit.js
node scripts/build-offline.cjs path-to-preview.html
```

Optional real Chromium smoke runner: `node scripts/test-browser.cjs`. It requires a functional Playwright installation and browser (QA only, NOT a runtime dependency). Set `FEEL_CHROMIUM_PATH` to the full Chrome/Chromium executable path if using an existing binary. This script checks three viewports, Studio export, plain/protected import, old and new direct URLs, and offline Viewer cache. It is included for running on a capable test machine; it did not run in this environment due to the missing browser binary. It does not replace WhatsApp handset testing.

## Mandatory release gates — test before copying into your Git repo
Use the provided QA bundle with non-personal samples. On a separate extracted folder, start a server (e.g. `py -m http.server 8000`), open localhost on the test machine. To test PWA on phones, use a separately staged HTTPS copy and synthetic gifts only. Do NOT push to live main yet.

1. Desktop Chrome and Edge, 1366×768 and 768px. Mobile Android Chrome, iOS Safari browser (320/390/430px, landscape), optional tablet. Check intro, Help, editor existing Canvas/Storybook/Cinema/Gifts simple/studio modes, drag/resize/groups, presets, old shared link from v4.2.2, media click/always behaviour. Inspect actual bouquet, book, ribbon, scroll and letter sequence as in TESTING.md.
2. Without installed Viewer: small gift Share → Copy link → recipient browser directly. No install prompt; for eligible URL verify QR actually opens correct gift. Test long copy via WhatsApp and confirm recipient's received link not truncated. Share large gift, confirm recommended .feel and opening message, both send together if actual share sheet permits; otherwise two-step guidance. Ensure message contains correct deployed Viewer address, not localhost for remote recipients.
3. Viewer browser: open valid small/large file via picker; wrong extension/damaged file handled; protected gift wrong pass rejects, right pass opens. Test after selecting a different file. Play click audio (synthetic silence fixture is intentionally silent; use your own authorized non-sensitive audio for playback testing) and real video/image fixtures. Compare original user image/audio/video quality.
4. Install Viewer using browser install affordance. In supported desktop OS, double click .feel and accept one-time association permission if offered. Confirm PDF, ZIP, HTML and ordinary images are not registered as Viewer file types. On Android, check WhatsApp attachment Share → FEEL Viewer and direct Open With if offered; some file managers and WhatsApp versions do not expose the custom type. iOS fallback: Save to Files, then select in Viewer. Do not repeatedly prompt for installation when browser detects installed Viewer.
5. Offline: wait for initial Viewer cache install; turn network off and reopen downloaded local gift. External linked media cannot work offline. Open standalone HTML in Chrome on desktop, test password and visuals, and test mobile file access independently; WhatsApp HTML preview limitations are unchanged.
6. Update lifecycle: on a staged HTTPS site, install first version, publish new Viewer cache generation (bump cache constant and descriptor, reader byte when required by new capabilities), then open a gift requiring newer Reader. Ensure simple Update & Open appears, pending file retained locally, activation and reload resume; test update interruption/offline and storage-full failure; verify old compatible gifts work. Do not expose version numbers during ordinary operation. Test all native prompts on actual devices.
7. Recheck Share help, no silent lossy conversion, old project backup, old links, browser reload, project autosave, optional publisher if used. Confirm no user-generated gift is stored in your Git repo. GitHub Pages deployment, public SEO/analytics, repo visibility and paid usage remain unchanged.
8. Only after all supported target device gates pass: backup/tag current Git state, copy release files, review git status/diff, commit and push. Roll back with git revert if needed, preserving existing links.

## Known decisions / not included
- No Cloudflare, new hosting, online gift storage, analytics, source-code hiding or store distribution. No unrestricted public publishing.
- No enforceable expiry/revocation of offline gifts or self-contained URLs. Only optional configured server can enforce expiry.
- No lossy image/audio/video compression or transcoding in the new export workflow. Existing already-resized uploads cannot be recovered.
- File extension alone may not register in WhatsApp on mobile; browser/OS limitations remain. Installation is user controlled, not silently forced. Browser download/open APIs do not prove that a recipient received the message.
