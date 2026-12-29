const loveMe = document.querySelector(".loveMe");
const times = document.querySelector("#times");

let timesClicked = 0;

// Load persisted likes (optional)
const stored = localStorage.getItem("likes");
if (stored) {
  timesClicked = Number(stored);
  times.textContent = timesClicked;
}

// Native double-click (desktop)
loveMe.addEventListener("dblclick", (e) => {
  createHeart(e);
});

// Touch double-tap support (mobile)
let lastTap = 0;
loveMe.addEventListener("pointerup", (e) => {
  if (e.pointerType !== "touch") return;
  const now = Date.now();
  if (now - lastTap < 300) {
    createHeart(e);
  }
  lastTap = now;
});

// Keyboard accessibility
loveMe.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    const rect = loveMe.getBoundingClientRect();
    createHeart({
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
    });
  }
});

const createHeart = (e) => {
  const heart = document.createElement("i");
  heart.classList.add("fas", "fa-heart");
  heart.setAttribute("aria-hidden", "true");

  const rect = loveMe.getBoundingClientRect();
  const xInside = e.clientX - rect.left;
  const yInside = e.clientY - rect.top;

  heart.style.top = `${yInside}px`;
  heart.style.left = `${xInside}px`;

  loveMe.appendChild(heart);

  times.textContent = ++timesClicked;
  localStorage.setItem("likes", timesClicked);

  heart.addEventListener("animationend", () => heart.remove());
};
