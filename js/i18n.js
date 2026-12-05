/* i18n.js — loads lang/<code>.json and applies texts to [data-i18n] elements.
   Language priority: ?lang= in URL → localStorage → browser language → "ru". */
(function () {
  "use strict";
  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "ru";
  var STORAGE_KEY = "lang";
  var dict = {};
  var current = DEFAULT_LANG;

  function isSupported(code) { return SUPPORTED.indexOf(code) !== -1; }

  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function store(code) {
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* private mode: ignore */ }
  }

  function detect() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isSupported(fromUrl)) return fromUrl;
    var stored = readStored();
    if (isSupported(stored)) return stored;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (nav === "kz") nav = "kk";
    return isSupported(nav) ? nav : DEFAULT_LANG;
  }

  function t(key) {
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function apply() {
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (value !== null) el.textContent = value; // textContent: never inject HTML
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var value = t(parts[1]);
        if (value !== null) el.setAttribute(parts[0], value);
      });
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === current));
    });
    updateLinks();
    document.dispatchEvent(new CustomEvent("i18n:applied", { detail: { lang: current } }));
  }

  // Keep the chosen language on internal links so visitors never get lost.
  function updateLinks() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!/^[a-z0-9-]+\.html/i.test(href)) return; // internal pages only
      var url = new URL(href, window.location.href);
      url.searchParams.set("lang", current);
      a.setAttribute("href", url.pathname.split("/").pop() + url.search + url.hash);
    });
    var url = new URL(window.location.href);
    if (url.searchParams.get("lang") !== current) {
      url.searchParams.set("lang", current);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  function load(code) {
    return fetch("lang/" + code + ".json", { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      });
  }

  function setLanguage(code) {
    if (!isSupported(code)) code = DEFAULT_LANG;
    return load(code).then(function (data) {
      dict = data;
      current = code;
      store(code);
      apply();
    }).catch(function (err) {
      // Graceful failure: keep the text already on the page (Russian defaults).
      console.warn("[i18n] could not load language '" + code + "':", err.message);
    });
  }

  window.I18N = {
    t: function (key, fallback) { var v = t(key); return v === null ? (fallback || key) : v; },
    lang: function () { return current; },
    setLanguage: setLanguage
  };

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(btn.getAttribute("data-lang")); });
    });
    setLanguage(detect());
  });
})();
