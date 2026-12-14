(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const fade = [
    ".header",
    ".hero-grid > div",
    ".cover-sheet",
    ".proof li",
    ".quote",
    ".split > div",
    ".section-head",
    ".theme",
    ".trail > li",
    ".gallery-grid > .card",
    ".panel",
    ".capture-grid > *",
    ".footer-grid > *",
    ".card-link",
    ".step",
    ".shot",
    ".faq details",
    ".float-wa",
    ".stats > *",
    ".band-grid > div",
    ".head",
    ".rows > .row",
    ".modules > .module",
    ".gallery > figure",
    ".two > article",
    ".enroll-grid > *",
    ".hero-copy",
    ".pills > *",
    ".grid6 > .tile",
    ".shots > figure",
    ".card.enroll > *",
  ].join(",");

  const zoom = ".portrait img, .cover > img, .quote-band img, .split img, .band-grid img, .panel > img, .orb";
  const fades = [...document.querySelectorAll(fade)];
  const zooms = [...document.querySelectorAll(zoom)];
  const counts = new Map();

  fades.forEach((el) => {
    const parent = el.parentElement;
    const index = counts.get(parent) || 0;
    counts.set(parent, index + 1);
    if (el.classList.contains("header") || el.classList.contains("float-wa")) return;
    el.style.setProperty("--reveal-delay", Math.min(index, 7) * 90 + "ms");
  });

  const floater = document.querySelector(".float-wa");
  if (floater) floater.style.setProperty("--reveal-delay", "420ms");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute("data-revealed", "");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px 12% 0px" });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      fades.forEach((el) => observer.observe(el));
      zooms.forEach((el) => observer.observe(el));
    });
  });
})();
