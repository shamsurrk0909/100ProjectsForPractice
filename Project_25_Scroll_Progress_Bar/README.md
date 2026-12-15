# Scroll Progress Bar

A lightweight and performant scroll progress indicator that visually shows how far the user has scrolled through the page. Built with vanilla HTML, CSS, and JavaScript — no libraries required.

---

## 📋 Description

The **Scroll Progress Bar** is a small, reusable UI component that displays a thin progress bar fixed at the top of the viewport. As the user scrolls down the page, the bar fills from left to right, indicating reading or scroll progress. It uses `requestAnimationFrame` for smooth updates and a passive scroll listener to keep performance high. The bar can optionally auto-hide when the user is at the very top of the page.

This project is ideal for blogs, documentation sites, long-form articles, and any page where showing reading progress enhances the user experience.

---

## ✨ Features

- **Real-Time Progress Tracking** — Bar fills based on the current scroll position.
- **Smooth Animation** — Uses `requestAnimationFrame` to batch updates and avoid jank.
- **Auto-Hide at Top** — Optionally hides the bar when the user is at the top of the page.
- **Responsive** — Recalculates on window resize to handle viewport changes.
- **Accessible** — Uses ARIA `progressbar` role with dynamic `aria-valuenow` updates.
- **Gradient Fill** — Stylish purple-to-cyan gradient by default.
- **Performant** — Passive scroll listener, GPU-friendly `will-change` hint, and minimal layout work.
- **No Dependencies** — Pure vanilla HTML, CSS, and JavaScript.
- **Easy to Customize** — Colors, height, and behavior controlled via CSS variables and a single config flag.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure and ARIA attributes |
| **CSS3** | Styling, gradients, transitions, and fixed positioning |
| **JavaScript (ES6+)** | Scroll calculation, DOM updates, and performance optimization |

No frameworks, no libraries, no build tools — just the platform.

---

## 📁 Project Structure

```
Scroll Progress Bar/
├── index.html      # Main HTML file with progress bar and demo content
├── styles.css      # CSS variables, layout, and progress bar styling
├── script.js       # Scroll calculation and update logic
└── README.md       # Project documentation
```

---

## 🚀 How to Use

1. **Clone or download** the repository to your local machine.
2. **Open `index.html`** in any modern web browser.
3. **Scroll down** the page to see the progress bar fill from left to right.
4. **Scroll back to the top** to see the bar auto-hide (if enabled).
5. **Resize the window** to verify the bar recalculates correctly.

### Integrating into Your Own Project

1. Copy the `.scroll-progress` markup from `index.html` into your page.
2. Copy the relevant CSS from `styles.css` into your stylesheet.
3. Copy the `script.js` logic into your JavaScript bundle or include it as a separate file.

---

## 📝 Code Explanation

### HTML

The progress bar is placed outside the main content so it stays fixed at the top:

```html
<div id="scrollProgress" class="scroll-progress" role="progressbar"
     aria-label="Page scroll progress"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
  <div class="scroll-progress__bar" id="scrollProgressBar"></div>
</div>
```

- **`role="progressbar"`** — announces progress to assistive technologies.
- **`aria-valuenow`** — updated dynamically by JavaScript.
- **Inner bar** — the visible fill element whose width is updated on scroll.

### CSS

CSS variables make the component easy to theme:

```css
:root {
  --progress-height: 6px;
  --progress-bg: rgba(255, 255, 255, 0.04);
  --progress-color: linear-gradient(90deg, #7c3aed, #06b6d4);
  --progress-transition: width 160ms linear;
}
```

Key behaviors:
- **`position: fixed`** keeps the bar pinned to the top.
- **`pointer-events: none`** prevents it from blocking clicks.
- **`.hidden` class** slides the bar up and fades it out when at the top.
- **`will-change: width`** hints to the browser for GPU acceleration.

### JavaScript

The script calculates the scroll percentage and updates the bar efficiently:

```javascript
function calculateScrollPercent() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight
  );
  const clientHeight = document.documentElement.clientHeight;
  const scrollable = Math.max(0, scrollHeight - clientHeight);
  const fraction = scrollable === 0 ? 0 : scrollTop / scrollable;
  const percent = Math.min(100, Math.max(0, fraction * 100));
  return { percent, scrollTop };
}
```

Performance pattern:
- **`requestAnimationFrame`** — batches updates into a single frame.
- **Passive scroll listener** — avoids blocking the main thread.
- **`ticking` flag** — prevents multiple rAF calls per frame.

---

## ⚙️ Configuration

### Auto-Hide Behavior

To control whether the bar hides when at the top of the page, edit `script.js`:

```javascript
const AUTO_HIDE_AT_TOP = true; // set false to always show the bar
```

### Visual Customization

Override CSS variables in `:root` or on `.scroll-progress`:

```css
:root {
  --progress-height: 6px;                                    /* bar thickness */
  --progress-bg: rgba(255, 255, 255, 0.04);                  /* track color */
  --progress-color: linear-gradient(90deg, #7c3aed, #06b6d4); /* fill color */
  --progress-transition: width 160ms linear;                 /* fill speed */
}
```

### Example: Solid Color Instead of Gradient

```css
:root {
  --progress-color: #06b6d4;
}
```

### Example: Thicker Bar on Desktop, Thinner on Mobile

```css
:root { --progress-height: 8px; }

@media (max-width: 520px) {
  :root { --progress-height: 4px; }
}
```

---

## 💡 Future Improvements

- Add a percentage text label next to the bar.
- Support per-section progress markers (chapter dots).
- Add smooth easing for the fill width.
- Show estimated reading time.
- Provide a horizontal-scroll variant.
- Add a React/Vue wrapper component.

---

## ⚠️ Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome | ✅ |
| Edge | ✅ |
| Firefox | ✅ |
| Safari | ✅ |
| Mobile browsers | ✅ |

Requires `requestAnimationFrame` and CSS custom properties — both supported in all modern browsers.

---

## 📄 License

This project is released under the **MIT License**.

You are free to use, modify, and distribute this project for personal or commercial purposes. Attribution is appreciated but not required.

---

## 👨‍💻 Author

Developed as a learning project to practice JavaScript, performance optimization, and accessible UI design.

---

*Made with ❤️ and JavaScript*

