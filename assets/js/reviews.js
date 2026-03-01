// assets/js/reviews.js
(function(){
  const list = document.getElementById("reviewsList");
  const tpl = document.getElementById("reviewCardTemplate");

  async function loadAllReviews(bookId = ""){
    if (!window.TTT_API || !list || !tpl) return;
    const params = {};
    if (bookId) params.bookId = bookId;

    const data = await window.TTT_API.getJSON(params);
    const reviews = Array.isArray(data?.reviews) ? data.reviews : (Array.isArray(data) ? data : []);

    list.innerHTML = "";
    if (!reviews.length){
      list.innerHTML = `<div class="col-12"><div class="alert alert-light border">No reviews yet.</div></div>`;
      return;
    }

    reviews.forEach((r) => {
      const node = tpl.content.cloneNode(true);
      node.querySelector(".review-name").textContent = r.name || "Anonymous";
      node.querySelector(".review-meta").textContent = r.meta || "";
      node.querySelector(".review-text").textContent = r.review || "";
      node.querySelector(".review-stars").textContent = "★★★★★".slice(0, Number(r.rating || 0)).padEnd(5, "☆");
      list.appendChild(node);
    });
  }

  // Reviews page filtering
  const filter = document.getElementById("reviewsBookFilter");
  if (filter){
    filter.addEventListener("change", () => loadAllReviews(filter.value));
    // initial load
    loadAllReviews("");
  }

  // Book page: submit + load reviews
  const bookPageList = document.getElementById("bookReviewsList");
  const bookTpl = document.getElementById("reviewCardTemplate");
  const bookIdEl = document.getElementById("bookId");
  const form = document.getElementById("reviewForm");
  const statusEl = document.getElementById("reviewStatus");
  const btn = document.getElementById("reviewSubmitBtn");

  function setStatus(msg, type="muted"){
    if (!statusEl) return;
    statusEl.className = `small text-${type}`;
    statusEl.textContent = msg;
  }

  async function loadBookReviews(bookId){
    if (!window.TTT_API || !bookPageList || !bookTpl) return;
    const data = await window.TTT_API.getJSON({ bookId });
    const reviews = Array.isArray(data?.reviews) ? data.reviews : (Array.isArray(data) ? data : []);
    bookPageList.innerHTML = "";
    if (!reviews.length){
      bookPageList.innerHTML = `<div class="col-12"><div class="alert alert-light border">Be the first to leave a review.</div></div>`;
      return;
    }
    reviews.forEach((r) => {
      const node = bookTpl.content.cloneNode(true);
      node.querySelector(".review-name").textContent = r.name || "Anonymous";
      node.querySelector(".review-meta").textContent = r.meta || "";
      node.querySelector(".review-text").textContent = r.review || "";
      node.querySelector(".review-stars").textContent = "★★★★★".slice(0, Number(r.rating || 0)).padEnd(5, "☆");
      bookPageList.appendChild(node);
    });
  }

  if (bookIdEl && bookPageList){
    const bookId = bookIdEl.textContent.trim();
    loadBookReviews(bookId);

    // Wire form bookId hidden field
    const bookIdField = document.getElementById("bookIdField");
    if (bookIdField) bookIdField.value = bookId;

    if (form){
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Honeypot
        const company = form.querySelector('[name="company"]')?.value?.trim();
        if (company) return;

        if (!form.checkValidity()){
          form.classList.add("was-validated");
          setStatus("Please fix the highlighted fields.", "danger");
          return;
        }
        if (!window.TTT_API){
          setStatus("Configuration missing. Please set SCRIPT_URL in config.js.", "danger");
          return;
        }

        btn.disabled = true;
        const original = btn.textContent;
        btn.textContent = "Submitting…";
        setStatus("Sending your review…", "muted");

        const payload = {
          action: "submitReview",
          bookId,
          name: form.name.value.trim(),
          rating: Number(form.rating.value),
          review: form.review.value.trim()
        };

        try{
          const res = await window.TTT_API.postJSON(payload);
          if (res?.status === "success"){
            form.reset();
            form.classList.remove("was-validated");
            setStatus("Thank you. Your review has been submitted.", "success");
            await loadBookReviews(bookId);
          } else {
            setStatus(res?.message || "Something went wrong. Please try again.", "danger");
          }
        } catch(err){
          setStatus(err.message || "Network error. Please try again.", "danger");
        } finally {
          btn.disabled = false;
          btn.textContent = original;
        }
      });
    }
  }
})();
