const codes = document.querySelectorAll(".code");

codes[0].focus();

codes.forEach((code, idx) => {
  code.addEventListener("keydown", (e) => {
    if (e.key >= 0 && e.key <= 9) {
      codes[idx].value = "";
      if (idx < codes.length - 1) {
        setTimeout(() => codes[idx + 1].focus(), 10);
      }
    } else if (e.key === "Backspace") {
      if (idx > 0) {
        setTimeout(() => codes[idx - 1].focus(), 10);
      }
    }
  });

  code.addEventListener("paste", (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (pasteData.length > 0) {
      for (let i = 0; i < pasteData.length; i++) {
        if (codes[idx + i]) {
          codes[idx + i].value = pasteData[i];
        }
      }
      const nextFocus = Math.min(idx + pasteData.length, codes.length - 1);
      codes[nextFocus].focus();
    }
  });
});
