(() => {
  const root = document.querySelector(".search");
  const input = document.getElementById("search-input");
  const list = document.getElementById("search-results");
  let fuse;
  input.value = new URLSearchParams(location.search).get("q") || "";

  fetch(root.dataset.index)
    .then((r) => r.json())
    .then((data) => {
      fuse = new Fuse(data, JSON.parse(root.dataset.options || "{}"));
      if (input.value) render();
    });

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function render() {
    if (!fuse) return;
    const q = input.value.trim();
    const hits = q ? fuse.search(q, { limit: 10 }) : [];
    list.innerHTML = hits
      .map(({ item }) =>
        `<li class="post-item"><a class="post-item-title" href="${esc(item.permalink)}">${esc(item.title)}</a>` +
        `<time class="post-item-date">${esc(item.date)}</time>` +
        `<p class="post-item-desc">${esc(item.summary.slice(0, 180))}</p></li>`)
      .join("");
  }

  input.addEventListener("input", render);
})();
