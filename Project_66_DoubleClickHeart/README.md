# ❤️ Double Click Heart

An interactive "double click to like" image widget built with vanilla HTML, CSS, and JavaScript. Every double click spawns an animated heart at the exact click position and increments a like counter.

![Double Click Heart Preview](preview.png)

## ✨ Features

- **Double Click to Like:** Double click (or double tap on mobile) anywhere on the image to spawn a heart.
- **Animated Hearts:** Hearts grow and fade out from the exact point of the click using CSS keyframe animations.
- **Like Counter:** Tracks how many times you've liked the image in real time.
- **Persistent Likes:** Uses `localStorage` so your like count survives page refreshes.
- **Mobile Support:** Touch double-tap detection via Pointer Events.
- **Keyboard Accessible:** Focus the image and press `Enter` or `Space` to like it.
- **Reduced Motion Support:** Respects `prefers-reduced-motion` for users who prefer less animation.

## 🛠️ Technologies Used

- **HTML5** – Semantic structure with ARIA labels and keyboard focus support
- **CSS3** – Keyframe animations (`@keyframes grow`), absolute positioning, box shadows, and responsive sizing with `min()`
- **JavaScript (ES6)** – Event listeners (`dblclick`, `pointerup`, `keydown`), DOM manipulation, and `localStorage` persistence
- **Font Awesome 5** – Heart icons
- **Google Fonts** – Oswald typeface

## 🚀 How to Run

1. Open the `Project_66_DoubleClickHeart` folder.
2. Double-click `index.html` to open it in your browser.
3. Double click (or double tap) on the car image to like it — watch the hearts fly! ❤️
