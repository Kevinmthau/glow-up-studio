# Glow Up Studio

Board-native magical makeover toy using the Mushka Brush, Blow dryer/Nozzle,
and Wand pieces.

See [docs/GAME_DESIGN_SPEC.md](docs/GAME_DESIGN_SPEC.md) for the full game
design spec and first playable prototype scope.

## Layout

- `web/`: Vite + TypeScript web game source copied from the SDK example.
- `android/`: Android harness project with this game's package identity.
- `vendor/`: Local Board Web SDK npm tarball used by `web/package.json`.
- `scripts/build_android.sh`: Builds web + Android, copies the debug APK,
  and can install/launch with `bdb`.

## Identity

- Android package/application id: `com.harrishill.glowupstudio`
- Android display label: `Glow Up Studio`
- Board app id: `glow-up-studio`
- APK output path: `Builds/Android/glow-up-studio-debug.apk`
- Current model path: `android/app/src/main/assets/model.tflite` using the Mushka detector model

Android treats the package/application id as the install identity. The display
label is only the name shown to users.

## Download

Download the latest debug APK from the GitHub release:

<https://github.com/Kevinmthau/glow-up-studio/releases/latest/download/glow-up-studio-debug.apk>

This APK is debug-signed for testing and local installation.

## Build

```bash
./scripts/build_android.sh
```

The script builds `web/dist`, runs the Android wrapper build, and copies the
debug APK to `Builds/Android/glow-up-studio-debug.apk`. It detects common local JDK and
Android SDK settings before invoking Gradle, so `JAVA_HOME` and
`ANDROID_HOME` usually do not need to be set manually. Use
`--install --launch` to deploy through `bdb` when Board device tooling is
installed.

```bash
bdb status
./scripts/build_android.sh --install --launch
adb install Builds/Android/glow-up-studio-debug.apk
```

The Android build copies `web/dist` into APK assets by default. Use
`./scripts/build_android.sh --web-target raw` only for the raw bridge test
page.

## Prototype Controls

- Brush: soft makeup, glitter, stickers, and face paint on the character's face.
- Blow dryer/Nozzle: hair lift, wave, curl, volume, straightening, and shine.
- Wand: sparkles, accessories, hair tint, and Magic Reveal.

Default glyph bindings are Brush `1`, Blow dryer `2`, and Wand `3`. Use the
in-app Bind buttons on hardware if the Mushka model reports different glyph IDs.

## Version Control

This game is published as a public GitHub repository at
<https://github.com/Kevinmthau/glow-up-studio>.

To recreate the remote manually with GitHub CLI:

```bash
gh repo create glow-up-studio --public --source . --remote origin --push
```

Without GitHub CLI:

```bash
git remote add origin git@github.com:<owner>/glow-up-studio.git
git push -u origin main
```

## Board Web SDK Updates

This game vendors the Board Web SDK npm tarball in `vendor/` and references it
from `web/package.json`. From the SDK repo, update the vendored SDK with:

```bash
./scripts/update-game-sdk.sh --game ../games/glow-up-studio
```
