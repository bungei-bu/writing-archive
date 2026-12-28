(() => {
  const candidatesBox = document.querySelector("#random-chapter-candidates");
  const titleLink = document.querySelector("#random-chapter-title");
  const workLabel = document.querySelector("#random-chapter-work");
  const excerpt = document.querySelector("#random-chapter-excerpt");
  const moreLink = document.querySelector("#random-chapter-more");

  if (!candidatesBox || !titleLink || !workLabel || !excerpt || !moreLink) {
    return;
  }

  const candidates = Array.from(
    candidatesBox.querySelectorAll(".random-chapter-candidate")
  );

  if (candidates.length === 0) return;

  const selected = candidates[Math.floor(Math.random() * candidates.length)];

  titleLink.href = selected.href;
  titleLink.textContent = selected.dataset.title || "";
  workLabel.textContent = selected.dataset.work || "";
  excerpt.textContent = selected.dataset.excerpt || "";
  moreLink.href = selected.href;
})();