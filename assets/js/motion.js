/**
 * motion.js — small intersection observer for .fade-up elements
 */
document.addEventListener("DOMContentLoaded", () => {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const els = document.querySelectorAll(".fade-up");
  if(!("IntersectionObserver" in window) || !els.length) return;

  const io = new IntersectionObserver((entries) => {
    for(const e of entries){
      if(e.isIntersecting){
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
});
