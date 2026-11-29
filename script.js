(function () {
  "use strict";

  var THEME_KEY = "about-me-theme";
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var toggleIcon = toggle && toggle.querySelector(".theme-toggle__icon");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function storeTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* storage unavailable: the choice just won't persist */
    }
  }

  // The explicit choice (if any) is applied by the inline script in <head>
  // before first paint; without one the page follows the system setting.
  function effectiveTheme() {
    return root.getAttribute("data-theme") || (darkQuery.matches ? "dark" : "light");
  }

  function syncToggle() {
    if (!toggle) return;
    var isDark = effectiveTheme() === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    if (toggleIcon) toggleIcon.textContent = isDark ? "☀️" : "🌙";
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      storeTheme(next);
      syncToggle();
    });
  }

  if (darkQuery.addEventListener) {
    darkQuery.addEventListener("change", syncToggle);
  }
  syncToggle();

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
