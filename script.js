// arya-site v3 — reveal on scroll + copy email

(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal
  var items = document.querySelectorAll("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.setAttribute("data-reveal", "in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // Reveal when intersecting, or when already scrolled past (anchor jumps)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.setAttribute("data-reveal", "in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  // Copy email
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      var value = btn.getAttribute("data-copy");
      var done = function () {
        btn.setAttribute("data-done", "1");
        btn.textContent = "Tersalin";
        window.setTimeout(function () {
          btn.removeAttribute("data-done");
          btn.textContent = "Salin";
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () { fallback(); });
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* noop */ }
        ta.remove();
      }
    });
  });
})();
