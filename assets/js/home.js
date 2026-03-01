// assets/js/home.js
// Optional: load featured reviews for the current book.
(async function(){
  const container = document.getElementById("featuredReviews");
  if (!container) return;

  // If API isn't configured yet, don't break the page.
  if (!window.TTT_API) return;

  const bookId = container.getAttribute("data-book-id");
  if (!bookId) return;

  try {
    const data = await window.TTT_API.getJSON({ bookId });
    const reviews = Array.isArray(data?.reviews) ? data.reviews : (Array.isArray(data) ? data : []);
    if (!reviews.length) return;

    const tpl = document.getElementById("reviewCardTemplate");
    if (!tpl) return;

    // Show top 3 most recent
    container.innerHTML = "";
    reviews.slice(0, 3).forEach((r) => {
      const node = tpl.content.cloneNode(true);
      node.querySelector(".review-name").textContent = r.name || "Anonymous";
      node.querySelector(".review-meta").textContent = r.meta || "";
      node.querySelector(".review-text").textContent = r.review || "";
      node.querySelector(".review-stars").textContent = "★★★★★".slice(0, Number(r.rating || 0)).padEnd(5, "☆");
      container.appendChild(node);
    });
  } catch (e) {
    // Silent fail for MVP; console only.
    console.warn("Featured reviews not loaded:", e.message);
  }
})();
