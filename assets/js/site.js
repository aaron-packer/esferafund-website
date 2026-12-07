/* Esfera Investment Group: site behaviour (no frameworks, no build step). */
(function () {
  "use strict";

  /* 1. Header: transparent over the hero, solid white once the page is scrolled.
        Each element that changes carries data-top="classes" and data-solid="classes". */
  var swapEls = document.querySelectorAll("header[data-top], header [data-top]");
  var strokeEls = document.querySelectorAll("header [data-top-stroke]");
  var isSolid = null;
  function setHeader(solid) {
    if (solid === isSolid) return;
    isSolid = solid;
    swapEls.forEach(function (el) {
      var from = (solid ? el.dataset.top : el.dataset.solid).split(" ");
      var to = (solid ? el.dataset.solid : el.dataset.top).split(" ");
      el.classList.remove.apply(el.classList, from);
      el.classList.add.apply(el.classList, to);
    });
    strokeEls.forEach(function (el) {
      el.setAttribute("stroke", solid ? el.dataset.solidStroke : el.dataset.topStroke);
    });
  }
  function onScroll() { setHeader(window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Mobile menu */
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("mobile-menu");
  var ICON_MENU = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
  var ICON_CLOSE = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = open ? ICON_CLOSE : ICON_MENU;
    });
  }

  /* 3. Fade-in on scroll for elements with class="reveal" */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* 4. Contact form: submits to Formspree (form id in the form's action URL) */
  document.querySelectorAll("form[data-formspree]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"], button:not([type])');
      var err = form.querySelector("[data-form-error]");
      var ok = form.parentNode.querySelector("[data-form-success]");
      var label = btn ? btn.innerHTML : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
      if (err) err.hidden = true;
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("Form error " + res.status);
          form.hidden = true;
          if (ok) ok.hidden = false;
        })
        .catch(function () {
          if (err) err.hidden = false;
          if (btn) { btn.disabled = false; btn.innerHTML = label; }
        });
    });
  });

  /* 5. Performance charts: hover / focus tooltip.
        Bars and points carry aria-label text such as "Oct '25: Esfera Net +4.48 percent". */
  document.querySelectorAll("[data-chart-viewport], [data-benchmark-viewport]").forEach(function (box) {
    var tip = box.querySelector('[role="status"]');
    if (!tip) return;
    function show(target, x, y) {
      var text = target.getAttribute("aria-label") || "";
      var parts = text.split(": ");
      tip.innerHTML = "";
      if (parts.length > 1) {
        var head = document.createElement("div");
        head.style.cssText = "font-weight:600;margin-bottom:4px;letter-spacing:.08em;text-transform:uppercase;";
        head.textContent = parts.shift();
        tip.appendChild(head);
      }
      parts.join(": ").split(/,\s*/).forEach(function (line) {
        var row = document.createElement("div");
        row.textContent = line.replace(/ percent\b/g, "%");
        tip.appendChild(row);
      });
      var r = box.getBoundingClientRect();
      tip.style.left = Math.min(Math.max(x - r.left, 90), r.width - 90) + "px";
      tip.style.top = (y - r.top - 12) + "px";
      tip.style.opacity = "1";
      tip.style.visibility = "visible";
    }
    function hide() { tip.style.opacity = "0"; tip.style.visibility = "hidden"; }
    box.querySelectorAll("svg [aria-label]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) { show(el, e.clientX, e.clientY); });
      el.addEventListener("mouseleave", hide);
      el.addEventListener("focus", function () {
        var b = el.getBoundingClientRect();
        show(el, b.left + b.width / 2, b.top);
      });
      el.addEventListener("blur", hide);
    });
  });
})();
