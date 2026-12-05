# seedborn-idle-releases
Seedborn Idle Android builds (APKs only)

The game's 📲 QR code and its update check read the latest release here:
`releases/latest/download/seedborn-idle.apk` and `releases/latest/download/version.json`.

**How a release is made:** the build session pushes `dist/seedborn-idle.apk` and `dist/version.json` to its branch,
and `.github/workflows/publish.yml` checks the APK (package, version, checksum, signing key, newer than live) and
publishes it as release `v<version>`, marked latest. The source code is in a private repo; nothing else lives here.
