# Design

The FitVerse brand masters. Nothing in this folder is served or bundled: the images the apps load live in `mobile/assets/` and `frontend/public/`. The Figma file [FitVerse Volt](https://www.figma.com/design/1mTOImnb0yS79T6RlSqHXb) is the source of truth for the brand and every screen, and the files here are exported from it.

## Files

| Path | What it is |
| --- | --- |
| `brand/logo-mark.svg` | The mark for light backgrounds: olive check, dark arms |
| `brand/logo-mark-on-dark.svg` | The mark for dark backgrounds: lime check, light arms |
| `brand/logo-mark-mono.svg` | One-color mark. Change its fill to the color you need |
| `brand/logo-mark-small-on-dark.svg` | Heavier mark for sizes under 24 px, for dark backgrounds |
| `brand/logo-wordmark.svg` | Mark and name for light backgrounds. The letters are outlines, so no font is needed |
| `brand/logo-wordmark-on-dark.svg` | Mark and name for dark backgrounds |
| `brand/app-icon.svg` | App icon: the mark on graphite, as a full square with no transparency or rounded corners |

## Exporting again

- **Clean the SVG after exporting.** Figma's connector adds the page background and the parent frames to each file. Keep only the logo's own `<path>` shapes, plus the background `<rect>` in the app icon.
- **Render to check it** on a light and a dark background: `rsvg-convert -h 200 design/brand/logo-mark.svg -o check.png` (`brew install librsvg`).

## Naming

Lowercase words separated by dashes, with no `fitverse-` prefix: what the image is, then its variant. A new brand gets a version (`-v2`) instead of overwriting these files.
