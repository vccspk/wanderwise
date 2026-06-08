# visionOS App Icon

visionOS icons are three 1024×1024 RGBA layers composited with parallax by the system.

This bundle ships:
- `master.png` — flat 1024² RGBA, same as your iOS marketing image but with alpha retained.
- `layer-back.png` — background flat (#ffffff).
- `layer-middle.png` — master duplicated as a placeholder.
- `layer-front.png` — master duplicated as a placeholder.

## What you still have to do

The middle/front layers should contain *semantic subsets* of your mark (e.g. background glyph vs. foreground type). We do not run semantic segmentation, so `layer-middle.png` and `layer-front.png` are placeholders.

Open `master.png` in Reality Composer Pro (Xcode → Window → Reality Composer Pro → File → New → App Icon), or split manually in Sketch / Figma / Photoshop. Apple docs: https://developer.apple.com/design/human-interface-guidelines/app-icons#visionOS.
