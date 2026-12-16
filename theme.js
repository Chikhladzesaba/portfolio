/* Light / dark switch.
   First visit: follows the visitor's phone or computer setting.
   After a click on the button: remembers the choice in this browser. */
(function () {
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: light)");
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.querySelector(".theme-btn");
    if (!btn) return;
    var light = theme === "light";
    btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (light ? '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>'
             : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>') +
      '</svg>';
  }

  apply(saved || (system.matches ? "light" : "dark"));   /* runs before the page is drawn, so no flash */

  document.addEventListener("DOMContentLoaded", function () {
    var linkedin = document.querySelector('.header a[href*="linkedin.com"]');
    if (!linkedin) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-btn";
    linkedin.parentNode.insertBefore(btn, linkedin);
    apply(root.getAttribute("data-theme"));
    btn.addEventListener("click", function () {
      saved = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      try { localStorage.setItem("theme", saved); } catch (e) {}
      apply(saved);
    });
    system.addEventListener("change", function () { if (!saved) apply(system.matches ? "light" : "dark"); });
  });
})();
