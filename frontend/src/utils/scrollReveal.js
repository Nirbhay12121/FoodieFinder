// Simple scroll reveal using IntersectionObserver
export function initScrollReveal() {
  if (typeof window === "undefined" || !window.IntersectionObserver) return;

  const revealSelector = ['.reveal', 'section', '.page-section', '.hero'].join(',');
  const els = Array.from(document.querySelectorAll(revealSelector));
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
  );

  els.forEach((el) => observer.observe(el));
}

export default initScrollReveal;
