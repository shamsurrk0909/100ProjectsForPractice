const smallCups = document.querySelectorAll(".cup-small");
const liters = document.getElementById("liters");
const percentage = document.getElementById("percentage");
const remained = document.getElementById("remained");

// Constants for configuration
const CUP_VOLUME_ML = 250;
const TOTAL_GOAL_ML = 2000;
const BIG_CUP_HEIGHT_PX = 330;

updateBigCup();

smallCups.forEach((cup, idx) => {
  cup.addEventListener("click", () => highlightCups(idx));
});

function highlightCups(idx) {
  // If the clicked cup is full, and it's the last cup OR the next cup is empty, deselect it
  if (
    smallCups[idx].classList.contains("full") &&
    (!smallCups[idx].nextElementSibling ||
      !smallCups[idx].nextElementSibling.classList.contains("full"))
  ) {
    idx--;
  }

  smallCups.forEach((cup, idx2) => {
    if (idx2 <= idx) {
      cup.classList.add("full");
    } else {
      cup.classList.remove("full");
    }
  });

  updateBigCup();
}

function updateBigCup() {
  const fullCups = document.querySelectorAll(".cup-small.full").length;
  const totalCups = smallCups.length;

  // Update Percentage Text and Height
  if (fullCups === 0) {
    percentage.style.visibility = "hidden";
    percentage.style.height = 0;
  } else {
    percentage.style.visibility = "visible";
    percentage.style.height = `${(fullCups / totalCups) * BIG_CUP_HEIGHT_PX}px`;
    percentage.innerText = `${(fullCups / totalCups) * 100}%`;
  }

  // Update Remained Text
  if (fullCups === totalCups) {
    remained.style.visibility = "hidden";
    remained.style.height = 0;
  } else {
    remained.style.visibility = "visible";
    // Calculate remaining liters using constants
    const remainingLiters = (TOTAL_GOAL_ML - CUP_VOLUME_ML * fullCups) / 1000;
    liters.innerText = `${remainingLiters}L`;
  }
}
