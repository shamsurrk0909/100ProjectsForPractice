/**
 * Form Input Wave
 * ----------------
 * Splits each <label> into individual <span> letters and assigns
 * a staggered transition-delay. When the CSS triggers the float-up
 * animation (on :focus or :valid), the letters appear to "wave".
 */
(() => {
  "use strict";

  const WAVE_DELAY_MS = 50; // Delay between each letter

  /**
   * Convert a label's text into individual <span> letters.
   * @param {HTMLLabelElement} label
   */
  function splitLabelIntoLetters(label) {
    // Skip if already processed (prevents double-wrapping)
    if (label.dataset.waveApplied === "true") return;

    const text = label.textContent.trim();
    if (!text) return;

    label.innerHTML = text
      .split("")
      .map(
        (letter, index) =>
          `<span style="transition-delay:${index * WAVE_DELAY_MS}ms">${letter}</span>`,
      )
      .join("");

    label.dataset.waveApplied = "true";
  }

  /**
   * Initialize wave effect on every label inside .form-control
   */
  function initWaveLabels() {
    const labels = document.querySelectorAll(".form-control label");
    labels.forEach(splitLabelIntoLetters);
  }

  // Run after DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWaveLabels);
  } else {
    initWaveLabels();
  }
})();
