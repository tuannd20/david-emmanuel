(function () {
  "use strict";

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Hero phone preview
  var screen = document.querySelector(".screen");
  var buttons = document.querySelectorAll(".switch button");
  if (screen && buttons.length) {
    var title = screen.querySelector("h3");
    var text = screen.querySelector("p");
    var index = 0;
    var timer = null;
    var show = function (i) {
      index = i;
      var b = buttons[i];
      screen.style.setProperty("--tone", "var(" + b.dataset.tone + ")");
      screen.dataset.shape = i;
      title.textContent = b.dataset.title;
      text.textContent = b.dataset.text;
      buttons.forEach(function (x, n) { x.setAttribute("aria-pressed", String(n === i)); });
    };
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { clearInterval(timer); show(i); });
    });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(function () { show((index + 1) % buttons.length); }, 3600);
    }
  }

  // Copy email
  var copy = document.querySelector("[data-copy]");
  if (copy) {
    copy.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(copy.dataset.copy).then(function () {
        copy.textContent = "Copied";
        setTimeout(function () { copy.textContent = "Copy address"; }, 1800);
      }, function () {});
    });
  }

  // Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // Legal table of contents
  var toc = document.querySelector(".toc");
  if (toc) {
    if (window.matchMedia("(max-width: 900px)").matches) toc.removeAttribute("open");
    var links = toc.querySelectorAll("a");
    var sections = document.querySelectorAll(".doc section");
    var spy = function () {
      var current = sections[0];
      sections.forEach(function (s) { if (s.getBoundingClientRect().top < 160) current = s; });
      links.forEach(function (a) { a.classList.toggle("on", a.hash === "#" + current.id); });
    };
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }
})();
