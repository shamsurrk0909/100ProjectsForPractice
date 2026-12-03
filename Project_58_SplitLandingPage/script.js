const left = document.querySelector(".left");
const right = document.querySelector(".right");
const container = document.querySelector(".container");
const buttons = document.querySelectorAll(".btn");

// --- Desktop: Hover Logic ---
left.addEventListener("mouseenter", () =>
  container.classList.add("hover-left"),
);
left.addEventListener("mouseleave", () =>
  container.classList.remove("hover-left"),
);

right.addEventListener("mouseenter", () =>
  container.classList.add("hover-right"),
);
right.addEventListener("mouseleave", () =>
  container.classList.remove("hover-right"),
);

// --- Mobile/Touch: Click Logic ---
// This allows mobile users to tap a panel to slide it open
left.addEventListener("click", () => {
  container.classList.add("hover-left");
  container.classList.remove("hover-right");
});

right.addEventListener("click", () => {
  container.classList.add("hover-right");
  container.classList.remove("hover-left");
});

// --- Accessibility: Keyboard Focus Logic ---
const leftBtn = left.querySelector(".btn");
const rightBtn = right.querySelector(".btn");

leftBtn.addEventListener("focus", () => container.classList.add("hover-left"));
leftBtn.addEventListener("blur", () =>
  container.classList.remove("hover-left"),
);

rightBtn.addEventListener("focus", () =>
  container.classList.add("hover-right"),
);
rightBtn.addEventListener("blur", () =>
  container.classList.remove("hover-right"),
);

// --- Prevent "#" jump on button click ---
buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    // Add your redirect logic here later (e.g., window.location.href = '...')
  });
});
