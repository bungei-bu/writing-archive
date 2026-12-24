(() => {
  const searchInput = document.querySelector("#work-search");
  const workItems = document.querySelectorAll(".work-item");
  const status = document.querySelector("#work-search-status");
  const results = document.querySelector("#work-search-results");

  if (!searchInput || !status || !results) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLocaleLowerCase("ja");
    let visibleCount = 0;

    results.replaceChildren();

    workItems.forEach((item) => {
      const link = item.querySelector("a");
      if (!link) return;

      const matches = link.textContent
        .trim()
        .toLocaleLowerCase("ja")
        .includes(query);

      item.hidden = query !== "";

      if (matches) {
        visibleCount++;

        if (query) {
          const resultItem = document.createElement("li");
          resultItem.appendChild(link.cloneNode(true));
          results.appendChild(resultItem);
        }
      }
    });

    status.textContent = query ? `${visibleCount}作品が見つかりました` : "";
  });
})();