// assets/js/join.js
(function(){
  const form = document.getElementById("joinForm");
  if (!form) return;

  const statusEl = document.getElementById("joinStatus");
  const btn = document.getElementById("joinSubmitBtn");

  function setStatus(msg, type="muted"){
    if (!statusEl) return;
    statusEl.className = `small text-${type}`;
    statusEl.textContent = msg;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot
    const company = form.querySelector('[name="company"]')?.value?.trim();
    if (company) return;

    // HTML5 validation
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
    btn.dataset.original = btn.textContent;
    btn.textContent = "Submitting…";
    setStatus("Sending your request…", "muted");

    const payload = {
      action: "joinRequest",
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      reason: form.reason.value.trim(),
      favouriteGenre: (form.favouriteGenre?.value || "").trim()
    };

    try{
      const res = await window.TTT_API.postJSON(payload);
      if (res?.status === "success"){
        form.reset();
        form.classList.remove("was-validated");
        setStatus("Request received. We’ll reach out to you soon.", "success");
      } else {
        setStatus(res?.message || "Something went wrong. Please try again.", "danger");
      }
    } catch(err){
      setStatus(err.message || "Network error. Please try again.", "danger");
    } finally {
      btn.disabled = false;
      btn.textContent = btn.dataset.original || "Submit request";
    }
  });
})();
