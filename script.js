const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".desktop-nav");

if (menuButton && nav) {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    const symbol = menuButton.querySelector("b");
    if (symbol) symbol.textContent = open ? "－" : "＋";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    const symbol = menuButton.querySelector("b");
    if (symbol) symbol.textContent = "＋";
  }));
}

// Scroll reveal: progressive enhancement; content remains visible if JS/observer is unavailable.
const revealTargets = document.querySelectorAll(
  ".intro-band, .section-top, .category-banner, .work-card, .section-bottom, .professional-feature, .service-strip, .about-heading, .about-body, .skills-section > *, .contact-section > *"
);
revealTargets.forEach((element, index) => {
  element.setAttribute("data-reveal", "");
  if (element.classList.contains("work-card")) {
    element.setAttribute("data-reveal-delay", String((index % 3) + 1));
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}

// Active navigation cue follows the section currently in view.
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      nav?.querySelectorAll("a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));
}

/* Premium motion — hero parallax + staggered card reveals (29 Nov 2026).
   Skipped entirely when the user prefers reduced motion, on small
   screens, or on coarse-pointer (touch) devices, to stay light. */
(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isCoarse = window.matchMedia("(pointer: coarse)").matches;

  /* Stagger the homepage project cards one after another within each
     .cards grid, instead of the earlier index-across-the-page delay. */
  document.querySelectorAll(".cards").forEach(function (grid) {
    grid.querySelectorAll(".work-card").forEach(function (card, i) {
      card.style.transitionDelay = ((i % 3) * 0.14) + "s";
    });
  });

  /* Subtle hero parallax: the background image drifts down slowly as
     the user scrolls, at ~18% of scroll speed. Only the hero is
     affected, and only while it is on screen. */
  if (reduceMotion || isCoarse || window.innerWidth < 641) return;
  var hero = document.querySelector(".hero");
  if (!hero) return;
  var ticking = false;
  function updateParallax() {
    ticking = false;
    var y = window.scrollY || 0;
    if (y > hero.offsetHeight * 1.2) return;
    hero.style.setProperty("--hero-bg-y", (52 + y * 0.03).toFixed(2) + "%");
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  }, { passive: true });
  updateParallax();
})();
