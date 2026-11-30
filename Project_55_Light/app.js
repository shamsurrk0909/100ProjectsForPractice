const btn = document.querySelector(".btn");
const body = document.body;
const audio = document.querySelector("#audio");
const swatches = document.querySelectorAll(".swatch");
const modeBtns = document.querySelectorAll(".mode-btn");

if (!btn || !audio) {
  console.error("Required elements (.btn or #audio) not found.");
}

audio.volume = 0.4;

/* ---------- Restore state ---------- */
const savedOn = localStorage.getItem("lightOn") === "true";
const savedColor = localStorage.getItem("lightColor") || "cool";
const savedMode = localStorage.getItem("lightMode") || "steady";

body.classList.toggle("on", savedOn);
body.dataset.color = savedColor;
body.dataset.mode = savedMode;
btn.setAttribute("aria-pressed", String(savedOn));

swatches.forEach((s) =>
  s.setAttribute("aria-pressed", String(s.dataset.color === savedColor)),
);
modeBtns.forEach((m) =>
  m.setAttribute("aria-pressed", String(m.dataset.mode === savedMode)),
);

/* ---------- Toggle handler ---------- */
btn.addEventListener("click", async () => {
  const isOn = body.classList.toggle("on");
  btn.setAttribute("aria-pressed", String(isOn));
  localStorage.setItem("lightOn", String(isOn));

  try {
    audio.currentTime = 0;
    await audio.play();
  } catch (err) {
    console.warn("Audio playback blocked or failed:", err);
  }
});

/* ---------- Color picker ---------- */
swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    const color = swatch.dataset.color;
    body.dataset.color = color;
    localStorage.setItem("lightColor", color);

    swatches.forEach((s) =>
      s.setAttribute("aria-pressed", String(s === swatch)),
    );
  });
});

/* ---------- Mode picker ---------- */
modeBtns.forEach((modeBtn) => {
  modeBtn.addEventListener("click", () => {
    const mode = modeBtn.dataset.mode;
    body.dataset.mode = mode;
    localStorage.setItem("lightMode", mode);

    modeBtns.forEach((m) =>
      m.setAttribute("aria-pressed", String(m === modeBtn)),
    );
  });
});

/* ---------- Audio error ---------- */
audio.addEventListener("error", () => {
  console.warn("Click sound failed to load.");
});
