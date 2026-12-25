(() => {
  const input = document.querySelector("#tag-search");
  const items = document.querySelectorAll(".tag-item");

  if (!input) return;

  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase("ja");

    items.forEach((item) => {
      const tagName = item.textContent.trim().toLocaleLowerCase("ja");
      item.style.display = tagName.includes(query) ? "" : "none";
    });
  });
})();