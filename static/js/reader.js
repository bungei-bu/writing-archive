(() => {
  const reader = document.querySelector(".reader-text");
  const sizeInput = document.querySelector("#font-size-input");
  const themeSelect = document.querySelector("#theme-select");

  if (!reader || !sizeInput || !themeSelect) return;

  const minSize = 12;
  const maxSize = 36;
  const savedSize = Number(localStorage.getItem("readerFontSize"));
  const savedTheme = localStorage.getItem("readerTheme");

  function setFontSize(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return;

    const size = Math.min(maxSize, Math.max(minSize, Math.round(number)));
    sizeInput.value = String(size);
    reader.style.fontSize = `${size}px`;
    localStorage.setItem("readerFontSize", String(size));
  }

  function setTheme(value) {
    const theme = value === "dark" ? "dark" : "light";

    reader.classList.toggle("is-light", theme === "light");
    reader.classList.toggle("is-dark", theme === "dark");
    themeSelect.value = theme;
    localStorage.setItem("readerTheme", theme);
  }

  sizeInput.addEventListener("change", () => {
    setFontSize(sizeInput.value);
  });

  themeSelect.addEventListener("change", () => {
    setTheme(themeSelect.value);
  });

  setFontSize(savedSize || 18);
  setTheme(savedTheme || "light");
})();