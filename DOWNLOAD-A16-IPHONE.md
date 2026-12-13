# iDROP AR - Download for A16 iPhone

Date: 2026-12-13

## Install on A16 iPhone (recommended)
1. Open https://blueisbetta.github.io/idrop-ar/ in Safari on the A16 iPhone.
2. Tap Share.
3. Tap Add to Home Screen.
4. Tap Add. iDROP AR installs as a standalone PWA with icon and offline cache.
5. Open iDROP AR from Home Screen. Tap Start camera, allow camera. Tap Enable motion, allow motion. Tap Drop marker or tap scene.

## Download ZIP
https://github.com/BlueIsBetta/idrop-ar/archive/refs/heads/main.zip

## Files
- index.html - A16 iPhone PWA shell, apple-touch-icon, service worker registration, Download ZIP link
- scene.js - canvas AR markers, camera fallback, WebXR check, iOS motion permission
- manifest.json - standalone PWA with icon
- icon.svg - app icon
- sw.js - offline cache

## Limits
- iPhone Safari does not provide WebXR immersive-ar; camera/canvas fallback is the A16 path.
- Native App Store / ARKit build is not included; this is installable/downloadable PWA + ZIP.
- Camera and motion require user permission on device.
