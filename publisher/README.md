# Optional FEEL hosted publisher
This optional Node.js server is **not** required for the core offline/GitHub Pages editor. No public server is deployed by the FEEL package. It does not implement a third-party hosting account, sign-up system or payment integration.

## Local demonstration (Windows PowerShell)
Install a supported current Node.js version only if you choose this optional server. From the extracted FEEL folder:
```powershell
$env:FEEL_PUBLISH_KEY = "replace-with-a-long-random-key"
$env:FEEL_PUBLIC_BASE = "http://127.0.0.1:4175"
node publisher/server.cjs
```
Open `http://127.0.0.1:4175`, create a gift, open Share → Publish hosted link. Endpoint `http://127.0.0.1:4175/api/publish`, enter the key separately. This works on your computer only; 127.0.0.1 links are NOT remotely shareable.

## Remote deployment
Use a host that can run the Node HTTP process with a persistent writable disk, HTTPS reverse proxy, enough RAM and an externally reachable base address. Configure:
- `FEEL_PUBLISH_KEY`: long random access key (secret, not in Git, not a viewer password).
- `FEEL_PUBLIC_BASE`: your actual HTTPS URL, no trailing path.
- `FEEL_BIND`: bind address appropriate to your HTTPS proxy (default loopback).
- `PORT`: process port (default 4175).
- `FEEL_DATA_DIR`: private persistent directory outside public static files.
- `FEEL_EDITOR_ORIGIN`: optional trusted GitHub Pages origin (e.g. https://username.github.io, no path). Needed if publishing from a separate GitHub Pages editor.
- `FEEL_PUBLIC_PUBLISH=1`: optionally permit anonymous uploads. OFF by default. Public upload requires deliberate abuse prevention, moderation, host limits and monitoring. This is a minimal self-host prototype, not a multi-user production account system.

Run behind HTTPS. Do not expose the local server's direct port publicly, and do not use the sample key. The deployment operator is responsible for hosting/abuse costs; free tier availability and persistent storage are not guaranteed. Keep publisher data private and never push `.data` to GitHub.

## Behavior
POST /api/publish accepts a normalized JSON snapshot or a client-encrypted payload. A random high-entropy ID produces an unlisted viewer URL, and a separate revoke key can view approximate open counts or revoke that link. Max published serialized size: 80 MiB. Default total quota: 512 MiB. Expiry: 1–30 days (anonymous: up to 7); expired links stop responding. Automatic cleanup on a later publishing request; schedule maintenance for inactive hosts. Limits and rate limiting are basic demonstration safeguards, not an abuse-proof service. A password uses browser AES-GCM encryption; the server sees ciphertext only, but knows request size/time. Unprotected snapshots are readable by the server operator and anyone with the recipient URL. View counts are not unique visitors. The browser stores only receipts and management keys for dashboard use, not the publisher access key.

Use offline download or manual separate GitHub Pages hosting if you want no backend. The included automated publisher test verifies a 20 MiB valid synthetic WAV transfer, encrypted payload retrieval, view count and revocation locally.
