# Baffin Bay, twice

The light and dark versions start with the same 480 × 134 grid. The moon replaces the sun, the windows light up, and the cabin stays put.

![Baffin Bay at sunset](sunset.svg)
![Baffin Bay at night](night.svg)

### How the water works

Look below the cabin. Each row of water samples a row above the waterline in reverse order. A little sideways drift and a few gaps break the mirror image into ripples. The amber streaks come from sampling the lit windows.

The [scene renderer](render.mts) uses a seeded random number generator, so the ripples stay in place across builds. A CSS animation fades a few glints in and out when the viewer allows motion.

- [pixels.mts](pixels.mts) draws on an integer grid, then merges adjacent pixels into runs and groups them by color to keep the SVG small.
- [cabin.mts](cabin.mts) draws the deck, cabin, Texas flag and skiff.
- [lettering.mts](lettering.mts) spells out my name with a set of bitmap letters.

### Render both scenes

Run this from the repository root with Node.js 22.18+ or 24+. No packages or fonts to install.

```sh
node art/render.mts
```
