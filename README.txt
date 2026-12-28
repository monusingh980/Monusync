MONU SYNC V1.0 — PHASE 1 UI PACKAGE

CONTENTS
- index.html: app screens and structure
- style.css: responsive dark neon design
- script.js: screen navigation and local audio preview
- manifest.json: PWA installation metadata
- sw.js: basic app-shell offline caching
- icons/: app icons

IMPORTANT STATUS
This ZIP contains Phase 1 frontend only.
Create Room generates a local demo code; Join Room is a placeholder.
Music playback works only on the phone selecting the local audio file.
No actual Wi-Fi discovery, room networking, music transfer, or synchronized multi-phone playback exists yet.
Those require the Node.js host server and networking work in later phases.

RUN IN ACODE
1. Extract the ZIP.
2. Open the MONU_SYNC_V1 folder in Acode.
3. Open index.html and use Acode Preview.
4. Test Create Room, Join Room, Settings, and local music playback.

PWA INSTALLATION
A PWA must be served over HTTPS or localhost for service worker installation.
For testing across phones, deploy the folder to an HTTPS static host.
Open the deployed URL in Chrome and use browser menu > Install app / Add to Home screen.
The PWA package is not an Android APK.

NEXT DEVELOPMENT
Phase 2: Node.js host server.
Phase 3: Wi-Fi Router and Host Hotspot connection flow.
Phase 4: transfer/preload audio on clients.
Phase 5: synchronized scheduled playback and drift correction.
