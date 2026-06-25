const links = Array.from(document.querySelectorAll(".topnav a"));
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    links.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${visible.target.id}`,
      );
    });
  },
  {
    rootMargin: "-25% 0px -60% 0px",
    threshold: [0.15, 0.3, 0.6],
  },
);

sections.forEach((section) => observer.observe(section));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.gsap && !reduceMotion) {
  gsap.defaults({ ease: "power2.out", duration: 0.7 });

  gsap.fromTo(
    ".hero-copy > *",
    { autoAlpha: 0, y: 18 },
    { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.8 },
  );

  gsap.fromTo(
    ".hero-panel",
    { autoAlpha: 0, y: 24, scale: 0.98 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, delay: 0.15 },
  );

  const flowPath = document.querySelector(".map-flow");
  if (flowPath) {
    const length = flowPath.getTotalLength();
    gsap.set(flowPath, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });
    gsap.to(flowPath, {
      strokeDashoffset: 0,
      duration: 1.45,
      delay: 0.45,
      ease: "power3.out",
    });
  }

  gsap.fromTo(
    ".map-node, .map-core",
    { autoAlpha: 0, scale: 0.96, transformOrigin: "center center" },
    { autoAlpha: 1, scale: 1, stagger: 0.06, delay: 0.35, duration: 0.55 },
  );

  const revealTargets = document.querySelectorAll(
    ".section-head, .summary-grid article, .focus-grid article, .section-copy, .knowledge-diagram, .model-card, figure, .refined-loop, .content-wheel, .stack-diagram, .comparison, .roadmap article, .requirement-grid article, .closing",
  );

  const revealObserver = new IntersectionObserver(
    (entries, entryObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        gsap.fromTo(
          entry.target,
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
        );
        entryObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );

  revealTargets.forEach((target) => {
    revealObserver.observe(target);
  });
}
