// assets/js/components.js
// Loads /components/*.html into elements that declare data-include="..."
// Also adds active state to navbar links and basic reveal animation.
async function includePartials() {
  const targets = document.querySelectorAll("[data-include]");
  await Promise.all(Array.from(targets).map(async (el) => {
    const path = el.getAttribute("data-include");
    if (!path) return;
    try {
      const res = await fetch(path, { cache: "no-cache" });
      if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
      el.innerHTML = await res.text();
      el.removeAttribute("data-include");
    } catch (err) {
      console.error(err);
      el.innerHTML = `<div class="container"><div class="alert alert-warning my-3">Component failed to load: ${path}</div></div>`;
    }
  }));

  // Active nav link
  const current = (location.pathname || "/").replace(/\/index\.html$/, "/");
  document.querySelectorAll("nav .nav-link").forEach((a) => {
    const href = (a.getAttribute("href") || "").replace(/\/index\.html$/, "/");
    if (href && href === current) a.classList.add("active");
  });

  // Reveal animation
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("is-visible");
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-animate="fade-up"]').forEach((el) => obs.observe(el));
}

document.addEventListener("DOMContentLoaded", includePartials);
