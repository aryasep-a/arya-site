// arya-site v3 — reveal on scroll + copy email

(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal (geometry-based — deterministic, no IntersectionObserver dependency)
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  function check() {
    var vh = window.innerHeight * 0.92;
    items = items.filter(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh) { // in viewport or already scrolled past
        el.setAttribute("data-reveal", "in");
        return false;
      }
      return true;
    });
    if (!items.length) {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    }
  }
  if (reduced) {
    items.forEach(function (el) { el.setAttribute("data-reveal", "in"); });
  } else {
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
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
