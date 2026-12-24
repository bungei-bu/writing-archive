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

      // 検索中は元の一覧を隠し、空欄なら元に戻す
      item.style.display = query ? "none" : "";

      if (query && matches) {
        visibleCount++;

        const resultItem = document.createElement("li");
        resultItem.appendChild(link.cloneNode(true));
        results.appendChild(resultItem);
      }
    });

    status.textContent = query ? `${visibleCount}作品が見つかりました` : "";
  });
})();