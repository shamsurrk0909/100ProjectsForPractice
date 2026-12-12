const btn = document.getElementById("btn");
const hexCode = document.getElementById("hexCode");

// Generate a random HEX color string
function generateRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

btn.addEventListener("click", () => {
  const newColor = generateRandomColor(); // Generate color ONCE

  document.body.style.backgroundColor = newColor; // Apply to body
  hexCode.textContent = newColor; // Apply to text

  // Bonus UX: Convert Hex to RGB to check if the color is very light.
  // If the color is too light, change the text to black so it's readable.
  const r = parseInt(newColor.slice(1, 3), 16);
  const g = parseInt(newColor.slice(3, 5), 16);
  const b = parseInt(newColor.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  if (brightness > 155) {
    hexCode.style.color = "#000";
    btn.style.color = "#000";
    btn.style.borderColor = "#000";
    btn.style.textShadow = "none";
  } else {
    hexCode.style.color = "#fff";
    btn.style.color = "#fff";
    btn.style.borderColor = "#fff";
    btn.style.textShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";
  }
});
