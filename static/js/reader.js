(() => {
  const reader = document.querySelector(".reader-text");
  const sizeInput = document.querySelector("#font-size-input");
  const themeSelect = document.querySelector("#theme-select");
  const readerShell = document.querySelector("#reader-shell");
  const previousButton = document.querySelector("#page-prev");
  const nextButton = document.querySelector("#page-next");
  const fullscreenButton = document.querySelector("#fullscreen-toggle");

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

    if (readerShell) {
      readerShell.classList.toggle("reader-shell-dark", theme === "dark");
    }

    themeSelect.value = theme;
    localStorage.setItem("readerTheme", theme);
  }

  function turnPage(direction) {
    const distance = reader.clientWidth;
    const amount = direction === "next" ? -distance : distance;

    reader.scrollBy({
      left: amount,
      behavior: "smooth"
    });
  }

  if (previousButton) {
    previousButton.addEventListener("click", () => turnPage("previous"));
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => turnPage("next"));
  }

  sizeInput.addEventListener("change", () => {
    setFontSize(sizeInput.value);
  });

  themeSelect.addEventListener("change", () => {
    setTheme(themeSelect.value);
  });

  function syncFullscreenButton() {
    if (!readerShell || !fullscreenButton) return;

    const active =
      document.fullscreenElement === readerShell ||
      readerShell.classList.contains("is-fullscreen");

    fullscreenButton.textContent = active ? "全画面を終了" : "全画面で読む";
  }

  async function toggleFullscreen() {
    if (!readerShell || !fullscreenButton) return;

    if (document.fullscreenElement === readerShell) {
      await document.exitFullscreen();
      return;
    }

    if (readerShell.classList.contains("is-fullscreen")) {
      readerShell.classList.remove("is-fullscreen");
      syncFullscreenButton();
      return;
    }

    if (readerShell.requestFullscreen) {
      try {
        await readerShell.requestFullscreen();
      } catch {
        readerShell.classList.add("is-fullscreen");
      }
    } else {
      readerShell.classList.add("is-fullscreen");
    }

    syncFullscreenButton();
  }

  if (fullscreenButton) {
    fullscreenButton.addEventListener("click", toggleFullscreen);
  }

  document.addEventListener("fullscreenchange", syncFullscreenButton);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && readerShell?.classList.contains("is-fullscreen")) {
      readerShell.classList.remove("is-fullscreen");
      syncFullscreenButton();
      return;
    }

    if (event.target.closest("input, select, textarea")) return;

    if (event.key === "ArrowLeft") turnPage("next");
    if (event.key === "ArrowRight") turnPage("previous");
  });

  setFontSize(savedSize || 18);
  setTheme(savedTheme || "light");
  syncFullscreenButton();
})();