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
    rootMargin: "-28% 0px -52% 0px",
    threshold: [0.18, 0.34, 0.62],
  },
);

slides.forEach((slide) => slideObserver.observe(slide));
if (slides[0]) setActiveSlide(slides[0]);

if (window.gsap && !reduceMotion) {
  const hasScrollTrigger = Boolean(window.ScrollTrigger);
  if (hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.defaults({
    ease: "expo.out",
    duration: 1,
  });

  gsap.fromTo(
    ".deck-header",
    { autoAlpha: 0, y: -22, scale: 0.97 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.85 },
  );

  gsap.fromTo(
    ".cover-copy > *, .slide-kicker",
    { autoAlpha: 0, y: 42 },
    { autoAlpha: 1, y: 0, stagger: 0.12, duration: 1.05, delay: 0.06 },
  );

  gsap.fromTo(
    ".capability-board",
    { autoAlpha: 0, y: 72, rotateX: 10, transformPerspective: 1100 },
    { autoAlpha: 1, y: 0, rotateX: 0, duration: 1.25, delay: 0.18 },
  );

  gsap.fromTo(
    ".capability-grid article, .capability-strip span",
    { autoAlpha: 0, y: 32 },
    { autoAlpha: 1, y: 0, stagger: 0.055, duration: 0.75, delay: 0.42 },
  );

  if (hasScrollTrigger) {
    gsap.utils.toArray(".evidence-shot img").forEach((image) => {
      gsap.fromTo(
        image,
        { scale: 0.92, autoAlpha: 0.72 },
        {
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: image,
            start: "top 92%",
            end: "bottom 34%",
            scrub: 0.65,
          },
        },
      );
    });

    gsap.utils.toArray(".slide-head span").forEach((copy) => {
      gsap.fromTo(
        copy,
        { autoAlpha: 0.32, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: copy,
            start: "top 84%",
            end: "top 46%",
            scrub: 0.7,
          },
        },
      );
    });

    gsap.utils.toArray(".roadmap-board article").forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 64 + index * 18, scale: 0.94, autoAlpha: 0.5 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            end: "top 52%",
            scrub: 0.8,
          },
        },
      );
    });

    ScrollTrigger.matchMedia({
      "(min-width: 1000px)": () => {
        ScrollTrigger.create({
          trigger: "#slide-09",
          start: "top 14%",
          end: "bottom 62%",
          pin: "#slide-09 .slide-head",
          pinSpacing: false,
        });

        gsap.fromTo(
          "#slide-09 .comparison-board",
          { y: 80 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#slide-09",
              start: "top 56%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
      },
    });
  }
}
