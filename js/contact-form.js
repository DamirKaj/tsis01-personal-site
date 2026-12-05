/* contact-form.js — client-side validation, then opens the visitor's mail app (mailto).
   Nothing is sent to or stored on a server. */
(function () {
  "use strict";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var RULES = {
    "cf-name": function (v) { return v.length >= 2 && v.length <= 60 ? null : "con.err.name"; },
    "cf-email": function (v) { return EMAIL_RE.test(v) && v.length <= 120 ? null : "con.err.email"; },
    "cf-message": function (v) { return v.length >= 10 && v.length <= 1000 ? null : "con.err.message"; }
  };

  function tr(key) { return window.I18N ? window.I18N.t(key) : key; }

  function check(input) {
    var errKey = RULES[input.id](input.value.trim());
    var out = document.getElementById(input.id + "-error");
    input.setAttribute("aria-invalid", errKey ? "true" : "false");
    out.textContent = errKey ? tr(errKey) : "";
    out.setAttribute("data-err", errKey || "");
    return !errKey;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var inputs = Object.keys(RULES).map(function (id) { return document.getElementById(id); });
    var status = document.getElementById("cf-status");

    inputs.forEach(function (input) {
      input.addEventListener("blur", function () { if (input.value) check(input); });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") check(input);
      });
    });

    // Re-translate visible error messages when the language changes.
    document.addEventListener("i18n:applied", function () {
      document.querySelectorAll(".error[data-err]").forEach(function (el) {
        var key = el.getAttribute("data-err");
        if (key) el.textContent = tr(key);
      });
      if (status.textContent) status.textContent = tr("con.ok");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      inputs.forEach(function (input) {
        if (!check(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) { status.textContent = ""; firstInvalid.focus(); return; }

      var name = inputs[0].value.trim();
      var email = inputs[1].value.trim();
      var message = inputs[2].value.trim();
      var subject = tr("con.form.subject") + ": " + name;
      var body = message + "\n\n— " + name + " <" + email + ">";
      status.textContent = tr("con.ok");
      window.location.href = "mailto:" + form.getAttribute("data-to") +
        "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  });
})();
