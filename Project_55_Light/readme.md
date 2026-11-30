# Interactive Smart Light 💡

A highly interactive and customizable CSS/JS light bulb project. It features multiple color themes, DJ lighting modes (Blink, Pulse, Strobe, Disco), and a realistic click sound.

<div style="display: flex; gap: 10px;">
  <img src="preview-red.png" alt="Smart Light Red" width="400"/>
  <img src="preview-green.png" alt="Smart Light Green" width="400"/>
</div>

## 🚀 Features

- **Color Customization:** Choose from 6 different bulb colors (Cool White, Warm, Red, Green, Blue, Purple).
- **DJ Modes:** Toggle between Steady, Blink, Pulse, Strobe, and Disco lighting effects.
- **State Persistence:** Uses `localStorage` to remember your exact settings (on/off, color, and mode) even after you refresh the page.
- **Audio Feedback:** Plays a realistic switch click sound using the HTML5 `<audio>` API.
- **Accessibility First:** Includes `aria-pressed` states for screen readers and respects `prefers-reduced-motion` to disable fast strobing for users prone to seizures.

## 🛠️ Technologies Used

- **HTML5** (Semantic tags, Audio API, Accessibility attributes)
- **CSS3** (CSS Variables, `box-shadow` layering, `@keyframes` animations, `backdrop-filter`)
- **JavaScript (ES6)** (LocalStorage, DOM manipulation, state management)
