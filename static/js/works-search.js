(() => {
  const titleInput = document.querySelector("#work-search");
  const tagInput = document.querySelector("#tag-search");
  const workItems = document.querySelectorAll(".work-item");
  const status = document.querySelector("#work-search-status");
  const results = document.querySelector("#work-search-results");

  if (!titleInput || !tagInput || !status || !results) return;

  function updateResults() {
    const titleQuery = titleInput.value.trim().toLocaleLowerCase("ja");
    const tagQuery = tagInput.value.trim().toLocaleLowerCase("ja");
    let count = 0;

    results.replaceChildren();

    workItems.forEach((item) => {
      const link = item.querySelector("a");
      if (!link) return;

      const title = link.textContent.trim().toLocaleLowerCase("ja");
      const tags = (item.dataset.tags || "")
        .split("||")
        .map((tag) => tag.trim().toLocaleLowerCase("ja"));

      const matchesTitle = !titleQuery || title.includes(titleQuery);
      const matchesTag = !tagQuery || tags.some((tag) => tag.includes(tagQuery));
      const matches = matchesTitle && matchesTag;
      const searching = titleQuery || tagQuery;

      item.style.display = searching ? "none" : "";

      if (searching && matches) {
        count++;
        const resultItem = document.createElement("li");
        resultItem.appendChild(link.cloneNode(true));
        results.appendChild(resultItem);
      }
    });

    status.textContent = titleQuery || tagQuery
      ? `${count}作品が見つかりました`
      : "";
  }

  titleInput.addEventListener("input", updateResults);
  tagInput.addEventListener("input", updateResults);
})();