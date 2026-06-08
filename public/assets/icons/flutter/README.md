# Flutter launcher icons

prompt-to-asset emits the config — flutter_launcher_icons emits the per-platform PNGs.

```bash
# From your Flutter project root (one-time setup):
flutter pub add dev:flutter_launcher_icons

# Copy the icon-1024.png + icon-1024-adaptive.png to assets/branding/flutter/.
# Then merge flutter_launcher_icons.yaml into your pubspec.yaml (or keep it
# as a separate file — the plugin supports both).

# Every time the mark changes, rerun:
dart run flutter_launcher_icons
```

App name used in the config: **app**
Adaptive background color: **#ffffff**

Reference: https://pub.dev/packages/flutter_launcher_icons
