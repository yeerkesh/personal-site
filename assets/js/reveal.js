/* Scroll reveal and header shadow. Motion only if the visitor allows it. */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Thin decorative progress line at the top of the page.
  var bar = null;
  if (header && !reduceMotion) {
    bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
  }

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      if (bar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var reduce =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    return;
  }

  var targets = document.querySelectorAll(
    "main > h1, .page-intro, .hero-text, .hero-figure, .fact-strip li, .card, .subject-card, .timeline-item"
  );
  if (!targets.length) {
    return;
  }

  document.documentElement.classList.add("js");

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add("is-visible");
          observer.unobserve(el);
          // Hand the element back to its normal hover styles after the entrance.
          window.setTimeout(function () {
            el.classList.remove("reveal", "is-visible");
            el.style.transitionDelay = "";
          }, 900);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach(function (el, i) {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    observer.observe(el);
  });
})();
