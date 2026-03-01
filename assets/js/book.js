/**
 * book.js — handles review submission + rendering on a single book page.
 * Expects a global BOOK_ID and (optionally) BOOK_TITLE and BOOK_MONTH_YEAR.
 */
function tttStars(n){
  const r = Math.max(0, Math.min(5, Number(n || 0)));
  return "★★★★★".slice(0, r) + "☆☆☆☆☆".slice(0, 5 - r);
}

function tttRender(container, reviews){
  const tpl = document.getElementById("reviewCardTemplate");
  container.innerHTML = "";
  if(!reviews || !reviews.length){
    container.innerHTML = "<div class='col-12'><div class='card-ttt p-4'>No reviews yet — be the first to share a reflection.</div></div>";
    return;
  }
  reviews.forEach((rv) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.querySelector(".review-name").textContent = rv.name || "Anonymous";
    node.querySelector(".review-meta").textContent = (window.BOOK_TITLE ? `${window.BOOK_TITLE} • ` : "") + (window.BOOK_MONTH_YEAR || "");
    node.querySelector(".review-stars").textContent = tttStars(rv.rating);
    node.querySelector(".review-text").textContent = rv.review || "";
    container.appendChild(node);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reviewForm");
  const grid = document.getElementById("bookReviewsGrid");
  const status = document.getElementById("bookReviewsStatus");

  const setStatus = (type, msg) => {
    if(!status) return;
    status.className = `alert mt-3 ${type === "success" ? "alert-success" : "alert-danger"}`;
    status.textContent = msg;
    status.hidden = !msg;
  };

  async function load(){
    if(!grid) return;
    try{
      const res = await window.TTT_API.getJSON({ action: "getReviews", bookId: window.BOOK_ID || "" });
      if(res.status !== "success") throw new Error(res.message || "Failed");
      tttRender(grid, res.data || []);
    }catch(err){
      console.error(err);
      if(grid) grid.innerHTML = "<div class='col-12'><div class='card-ttt p-4'>Reviews will appear here after Apps Script is connected.</div></div>";
    }
  }

  if(form){
    const btn = form.querySelector("button[type='submit']");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const honeypot = form.querySelector("input[name='company']");
      if(honeypot && honeypot.value.trim()) return;

            if(btn){ btn.disabled = true; btn.textContent = "Submitting…"; }

      const payload = {
        action: "submitReview",
        bookId: window.BOOK_ID || "",
        bookTitle: window.BOOK_TITLE || "",
        monthYear: window.BOOK_MONTH_YEAR || "",
        name: form.name.value.trim(),
        rating: Number(form.rating.value),
        review: form.review.value.trim()
      };

      try{
        const res = await window.TTT_API.postJSON(payload);
        if(res.status === "success"){
          form.reset();
          setStatus("success", "Thank you — your reflection has been submitted.");
          await load();
        }else{
          setStatus("error", res.message || "Submission failed. Try again.");
        }
      }catch(err){
        console.error(err);
        setStatus("error", "Could not submit right now. Please try again later.");
      }finally{
        if(btn){ btn.disabled = false; btn.textContent = "Submit Review"; }
      }
    });
  }

  load();
});
