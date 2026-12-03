# 🎮 Split Landing Page

An interactive split-screen landing page for PS5 and Xbox Series X. Built with vanilla HTML, CSS, and JavaScript.

![Split Landing Page Preview](preview.png)

## ✨ Features
- 🖱️ **Smooth Hover Effect:** The panels dynamically expand to 75% width on hover.
- 📱 **Mobile/Touch Support:** Tap a panel on mobile devices to slide it open.
- ⌨️ **Keyboard Accessible:** Fully navigable using the `Tab` key and focus states for screen readers.
- 🚀 **Optimized Loading:** Images are preloaded to prevent flashing when the page first loads.

## 🛠️ Technologies Used
- **HTML5** (Semantic structure, Preload tags)
- **CSS3** (Flexbox/Positioning, CSS Variables, Transitions)
- **JavaScript** (Event Listeners for hover, click, and focus states)

## 🚀 Usage
Just open `index.html` in your browser. No build tools or installations required.

## ⚙️ Customization
You can easily customize the look by editing the `:root` variables at the top of `style.css`:
- `--hover-width` (default `75%`)
- `--speed` (default `1000ms`)
- `--left-bg-color` / `--right-bg-color` (overlay colors)
