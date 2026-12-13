/* =========================================================
   form-validation.js — validacija kontakt forme
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var statusBox = document.getElementById("form-status");
  var submitBtn = form.querySelector("button[type='submit']");

  var fields = {
    name: {
      el: document.getElementById("field-name"),
      validate: function (v) { return v.trim().length >= 2; },
      message: "Unesite ime i prezime (najmanje 2 karaktera)."
    },
    email: {
      el: document.getElementById("field-email"),
      validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      message: "Unesite ispravnu email adresu (npr. ime@primer.com)."
    },
    phone: {
      el: document.getElementById("field-phone"),
      validate: function (v) {
        if (v.trim() === "") return true; // opciono polje
        return /^[0-9+\s()-]{6,20}$/.test(v.trim());
      },
      message: "Unesite ispravan broj telefona."
    },
    subject: {
      el: document.getElementById("field-subject"),
      validate: function (v) { return v.trim().length >= 3; },
      message: "Unesite naslov poruke (najmanje 3 karaktera)."
    },
    message: {
      el: document.getElementById("field-message"),
      validate: function (v) { return v.trim().length >= 10; },
      message: "Poruka mora imati najmanje 10 karaktera."
    }
  };

  function showError(key) {
    var group = fields[key].el.closest(".form-group");
    group.classList.add("has-error");
  }
  function clearError(key) {
    var group = fields[key].el.closest(".form-group");
    group.classList.remove("has-error");
  }

  function validateField(key) {
    var value = fields[key].el.value;
    var valid = fields[key].validate(value);
    valid ? clearError(key) : showError(key);
    return valid;
  }

  // Validacija u realnom vremenu (na izlazak iz polja i pri kucanju nakon greške)
  Object.keys(fields).forEach(function (key) {
    var el = fields[key].el;
    if (!el) return;
    el.addEventListener("blur", function () { validateField(key); });
    el.addEventListener("input", function () {
      if (el.closest(".form-group").classList.contains("has-error")) {
        validateField(key);
      }
    });
  });

  function setStatus(type, text) {
    statusBox.className = "form-status show " + type;
    statusBox.textContent = text;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var allValid = true;
    var firstInvalidEl = null;

    Object.keys(fields).forEach(function (key) {
      if (!fields[key].el) return;
      var ok = validateField(key);
      if (!ok) {
        allValid = false;
        if (!firstInvalidEl) firstInvalidEl = fields[key].el;
      }
    });

    if (!allValid) {
      setStatus("error", "Molimo ispravite označena polja pre slanja poruke.");
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    // Simulacija slanja (nema backend-a) — ovde se lako može ubaciti fetch() ka serveru/API-ju
    submitBtn.disabled = true;
    submitBtn.textContent = "Slanje u toku...";

    setTimeout(function () {
      setStatus("success", "Hvala! Vaša poruka je uspešno poslata. Odgovoriću Vam u najkraćem roku.");
      form.reset();
      Object.keys(fields).forEach(clearError);
      submitBtn.disabled = false;
      submitBtn.textContent = "Pošalji poruku";
    }, 900);
  });
});
