(() => {
  const input = document.querySelector("#tag-search");
  const items = document.querySelectorAll(".tag-item");

  if (!input) return;

  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase("ja");

    items.forEach((item) => {
      const text = item.textContent.toLocaleLowerCase("ja");
      item.style.display = text.includes(query) ? "" : "none";
    });
  });
})();