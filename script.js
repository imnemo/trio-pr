const navLinks = Array.from(document.querySelectorAll(".deck-nav a"));
const slides = Array.from(document.querySelectorAll(".slide"));
const progressItems = Array.from(document.querySelectorAll(".progress-rail span"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const setActiveSlide = (slide) => {
  const slideId = slide.id;
  const slideNumber = slide.dataset.slide;

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${slideId}`);
  });

  progressItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.progress === slideNumber);
  });
};

const slideObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visible) setActiveSlide(visible.target);
  },
  {
    rootMargin: "-26% 0px -54% 0px",
    threshold: [0.16, 0.32, 0.58],
  },
);

slides.forEach((slide) => slideObserver.observe(slide));
if (slides[0]) setActiveSlide(slides[0]);

if (window.gsap && !reduceMotion) {
  gsap.defaults({
    ease: "expo.out",
    duration: 0.9,
  });

  gsap.fromTo(
    ".deck-header",
    { autoAlpha: 0, y: -18, scale: 0.98 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.8 },
  );

  gsap.fromTo(
    ".cover-copy > *, .slide-kicker",
    { autoAlpha: 0, y: 28 },
    { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.95, delay: 0.08 },
  );

  gsap.fromTo(
    ".market-console",
    { autoAlpha: 0, y: 34, rotateX: 7, transformPerspective: 900 },
    { autoAlpha: 1, y: 0, rotateX: 0, duration: 1.1, delay: 0.18 },
  );

  gsap.fromTo(
    ".website-preview, .knowledge-feed .feed-card",
    { autoAlpha: 0, y: 26 },
    { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.8, delay: 0.45 },
  );

  const revealTargets = document.querySelectorAll(
    [
      ".slide-head",
      ".concern-board article",
      ".knowledge-pipeline",
      ".evidence-shot",
      ".market-source-panel",
      ".market-stage",
      ".market-output-panel",
      ".market-pipeline span",
      ".security-stack div",
      ".deal-track span",
      ".deal-core",
      ".deal-panels article",
      ".two-up article",
      ".arch-row",
      ".architecture-board aside",
      ".workspace-mini figure",
      ".comparison-row",
      ".roadmap-board article",
      ".requirements-strip span",
    ].join(", "),
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        gsap.fromTo(
          entry.target,
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 0.78 },
        );
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -14% 0px", threshold: 0.12 },
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
}
