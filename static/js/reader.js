(() => {
  const reader = document.querySelector(".reader-text");
  const smallerButton = document.querySelector("#font-smaller");
  const largerButton = document.querySelector("#font-larger");
  const themeButton = document.querySelector("#theme-toggle");

  if (!reader || !smallerButton || !largerButton || !themeButton) {
    return;
  }

  const minSize = 14;
  const maxSize = 30;
  const savedSize = localStorage.getItem("literary-archive-font-size");
  let fontSize = savedSize ? Number(savedSize) : 18;

  if (!Number.isFinite(fontSize) || fontSize < minSize || fontSize > maxSize) {
    fontSize = 18;
  }

  function applyFontSize() {
    reader.style.fontSize = `${fontSize}px`;
    localStorage.setItem("literary-archive-font-size", String(fontSize));
  }

  smallerButton.addEventListener("click", () => {
    fontSize = Math.max(minSize, fontSize - 2);
    applyFontSize();
  });

  largerButton.addEventListener("click", () => {
    fontSize = Math.min(maxSize, fontSize + 2);
    applyFontSize();
  });

  const savedTheme = localStorage.getItem("literary-archive-theme");
  reader.classList.toggle("is-white", savedTheme === "white");

  function updateThemeButton() {
    const isWhite = reader.classList.contains("is-white");
    themeButton.textContent = isWhite ? "紙色に戻す" : "白背景にする";
    themeButton.setAttribute("aria-pressed", String(isWhite));
  }

  themeButton.addEventListener("click", () => {
    const isWhite = reader.classList.toggle("is-white");
    localStorage.setItem(
      "literary-archive-theme",
      isWhite ? "white" : "paper"
    );
    updateThemeButton();
  });

  applyFontSize();
  updateThemeButton();
})();