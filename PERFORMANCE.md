# Performance Optimization Note

## What was done
| Technique | Benefit |
|---|---|
| Entrance and hover movement use `transform`; entrance fade uses `opacity` | Movement and fading avoid layout recalculation and can usually be handled by the compositor |
| No `transition: all`; properties are listed explicitly | The browser never animates layout properties by accident |
| Themes override CSS variables only | One stylesheet, no duplicated rules, a single attribute change switches the theme |
| Theme is set by a tiny inline script in `<head>` | No flash of the wrong theme on load |
| Main script uses `defer` | HTML parsing is not blocked by it |
| One delegated click listener for all card buttons | Fewer listeners to create and maintain |
| One web font (Poppins, `display=swap`, system fallback), emoji and inline SVG art | Text shows immediately; no image downloads or frameworks |
| `:has()` selectors are anchored to `.card` and `.item` | Limits the elements the browser has to re-check |
| `prefers-reduced-motion` turns off animations and transitions | Accessibility, and less rendering work |

## Trade-offs
- Colour, border and shadow transitions (theme change, hover) cause repaints. They are short and run only on user action.
- `will-change` was left out on purpose, since it uses extra memory and these animations are small.

## Possible next steps
Minify the CSS and JS, enable compression and caching on the server, and measure with Lighthouse. A Lighthouse audit has not been run for this version.

## Browser support
`:has()` and container queries need a current browser (Chrome/Edge 105+, Safari 16+, Firefox 121+).
