# Form Input Wave

A login form with an animated "wave" label effect, pill-shaped inputs, and soft shadows.

## Features

- **Wave animation** — label letters ripple upward one by one on focus/fill
- **Pill-shaped inputs & button** — fully rounded sides
- **Soft shadows** — layered depth on card, inputs, and button
- **Accessible** — focus rings, `prefers-reduced-motion` support, proper input types
- **Responsive** — works on mobile and desktop

## Files

| File | Purpose |
|------|---------|
| `index.html` | Form structure |
| `style.css` | Styling, shapes, shadows, animation |
| `script.js` | Splits labels into staggered letters |

## How It Works

1. `script.js` splits each `<label>` into `<span>` letters with a staggered `transition-delay`.
2. CSS moves the letters up when the input is `:focus` or `:valid`.
3. The stagger creates the wave effect.

## Usage

Open `index.html` in a browser. No build step or dependencies required.

## Customize

Edit the CSS variables in `:root` (`style.css`):

```css
:root {
  --bg-color: steelblue;
  --accent-color: lightblue;
  --radius-pill: 999px;
  --speed: 0.3s;
}
```

Change `WAVE_DELAY_MS` in `script.js` to adjust wave speed.
