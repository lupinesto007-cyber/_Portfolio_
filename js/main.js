/* =========================================================
   main.js — zajednička logika za sve stranice
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- HAMBURGER MENI ---------- */
  var hamburger = document.querySelector(".hamburger");
  var navLinks  = document.querySelector(".nav-links");
  var overlay   = document.querySelector(".nav-overlay");

  function closeMenu(){
    hamburger.classList.remove("is-open");
    navLinks.classList.remove("is-open");
    overlay.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  function openMenu(){
    hamburger.classList.add("is-open");
    navLinks.classList.add("is-open");
    overlay.classList.add("is-open");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  if (hamburger && navLinks && overlay) {
    hamburger.addEventListener("click", function () {
      var isOpen = navLinks.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });
    overlay.addEventListener("click", closeMenu);
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    // Zatvori meni ako se prozor vrati na desktop širinu
    window.addEventListener("resize", function () {
      if (window.innerWidth > 880) closeMenu();
    });
  }

  /* ---------- OZNAČI AKTIVNU STRANICU + KLIZNI INDIKATOR ---------- */
  var currentPage = (document.body.getAttribute("data-page") || "").trim();
  var links = document.querySelectorAll(".nav-links a[data-nav]");
  var indicator = document.querySelector(".nav-indicator");
  var activeLink = null;

  links.forEach(function (link) {
    if (link.getAttribute("data-nav") === currentPage) {
      link.classList.add("active");
      activeLink = link;
    }
  });

  function moveIndicator(){
    if (!indicator || !activeLink || window.innerWidth <= 880) {
      if (indicator) indicator.style.opacity = 0;
      return;
    }
    var navList = indicator.parentElement.getBoundingClientRect();
    var rect = activeLink.getBoundingClientRect();
    indicator.style.left = (rect.left - navList.left) + "px";
    indicator.style.width = rect.width + "px";
    indicator.style.opacity = 1;
  }
  moveIndicator();
  window.addEventListener("resize", moveIndicator);
  window.addEventListener("load", moveIndicator);

  /* ---------- REVEAL ANIMACIJA NA SKROL ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- SKILL BARS (O meni) ---------- */
  var skillBars = document.querySelectorAll(".skill-bar span");
  if ("IntersectionObserver" in window && skillBars.length) {
    var ioSkills = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var target = entry.target.getAttribute("data-value") || "0";
          entry.target.style.width = target + "%";
          ioSkills.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    skillBars.forEach(function (el) { ioSkills.observe(el); });
  }

  /* ---------- FILTER RADOVA ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var workItems = document.querySelectorAll(".work-item");
  if (filterBtns.length && workItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var filter = btn.getAttribute("data-filter");
        workItems.forEach(function (item) {
          var cat = item.getAttribute("data-category");
          var show = (filter === "sve" || filter === cat);
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ---------- GODINA U FOOTERU ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- PARTICLES.JS ---------- */
  if (window.particlesJS) {
    particlesJS("particles-js", {
      particles: {
        number: { value: 62, density: { enable: true, value_area: 900 } },
        color: { value: ["#C9A24B", "#4F7CFF", "#EDEFF3"] },
        shape: { type: "circle" },
        opacity: {
          value: 0.45,
          random: true,
          anim: { enable: true, speed: 0.4, opacity_min: 0.1, sync: false }
        },
        size: {
          value: 2.6,
          random: true,
          anim: { enable: false }
        },
        line_linked: {
          enable: true,
          distance: 140,
          color: "#3a4258",
          opacity: 0.35,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.9,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 160, line_linked: { opacity: 0.6 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }
});
