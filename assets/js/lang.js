/*
 * lang.js — stores the chosen language in localStorage (safely).
 * On the root page (body[data-lang-redirect]) it redirects to the
 * saved language folder when one exists.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "lang";
  var VALID_LANGS = ["kk", "ru", "en"];

  function readSavedLang() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Storage unavailable (e.g. blocked cookies) — the site still works. */
    }
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[data-lang]");
    if (link) {
      saveLang(link.getAttribute("data-lang"));
    }
  });

  if (document.body.hasAttribute("data-lang-redirect")) {
    var saved = readSavedLang();
    if (saved && VALID_LANGS.indexOf(saved) !== -1) {
      window.location.replace("/" + saved + "/");
    }
  }
})();
