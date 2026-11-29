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

  /* ---------- Language ---------- */

  var LANG_KEY = "about-me-lang";
  var dict = window.I18N || {};
  var langButtons = document.querySelectorAll(".lang-switch__btn");

  function readStoredLang() {
    try {
      return localStorage.getItem(LANG_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* storage unavailable: the choice just won't persist */
    }
  }

  function detectLang() {
    var stored = readStoredLang();
    if (stored && dict[stored]) return stored;
    var browser = (navigator.language || "").toLowerCase();
    return browser.indexOf("ru") === 0 || !dict.en ? "ru" : "en";
  }

  function applyLang(lang) {
    var t = dict[lang];
    if (!t) return;
    root.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key in t) el.textContent = t[key];
    });

    // Format: "attr:key; attr2:key2"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var attr = parts[0].trim();
        var key = (parts[1] || "").trim();
        if (attr && key in t) el.setAttribute(attr, t[key]);
      });
    });

    langButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      applyLang(lang);
      storeLang(lang);
    });
  });

  applyLang(detectLang());

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
