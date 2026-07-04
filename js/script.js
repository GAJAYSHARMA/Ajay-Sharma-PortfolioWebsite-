/* ============================================================
   Ajay Sharma — WFM Portfolio
   Vanilla JS: theme toggle, mobile nav, live clock, typewriter,
   animated counters/bars, scroll reveal, contact form validation.
   ============================================================ */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle ---------- */
  var themeToggle = document.getElementById("themeToggle");
  var root = document.documentElement;
  var STORAGE_KEY = "ajaysharma-theme";

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      themeToggle.setAttribute("aria-pressed", "true");
      themeToggle.setAttribute("aria-label", "Switch to dark theme");
    } else {
      root.removeAttribute("data-theme");
      themeToggle.setAttribute("aria-pressed", "false");
      themeToggle.setAttribute("aria-label", "Switch to light theme");
    }
  }

  var savedTheme = null;
  try { savedTheme = window.localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage unavailable */ }

  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    applyTheme("light");
  }

  themeToggle.addEventListener("click", function () {
    var isLight = root.getAttribute("data-theme") === "light";
    var next = isLight ? "dark" : "light";
    applyTheme(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
  });

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");

  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) closeNav();
  });

  /* ---------- Live Hyderabad clock ---------- */
  var timeEl = document.getElementById("localTime");
  function updateClock() {
    try {
      var formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      timeEl.textContent = "Hyderabad — " + formatter.format(new Date());
    } catch (e) {
      timeEl.textContent = "Hyderabad";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Typewriter ---------- */
  var typewriterEl = document.getElementById("typewriter");
  var phrases = [
    "accurate forecasts.",
    "reliable schedules.",
    "protected SLAs.",
    "clear KPI stories."
  ];

  function typewriterLoop() {
    if (prefersReducedMotion) {
      typewriterEl.textContent = phrases[0];
      return;
    }
    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function tick() {
      var current = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        typewriterEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1500);
          return;
        }
      } else {
        charIndex--;
        typewriterEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 35 : 65);
    }
    tick();
  }
  typewriterLoop();

  /* ---------- Scroll reveal + counters + skill bars ---------- */
  var revealTargets = document.querySelectorAll(
    ".section-head, .about__grid, .timeline__item, .expertise-card, .skill, .service-card, .cert-card, .edu-item, .contact__grid"
  );
  revealTargets.forEach(function (el) { el.setAttribute("data-reveal", ""); });

  var countTargets = document.querySelectorAll("[data-count]");

  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    var start = 0;
    var duration = 1200;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(start + (target - start) * eased);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var kpiBars = document.querySelectorAll(".kpi__bar-fill");

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");

        if (entry.target.hasAttribute("data-count")) {
          animateCount(entry.target);
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  revealTargets.forEach(function (el) { observer.observe(el); });
  countTargets.forEach(function (el) { observer.observe(el); });

  /* KPI bars in hero animate shortly after load regardless of scroll */
  window.addEventListener("load", function () {
    setTimeout(function () {
      kpiBars.forEach(function (bar) {
        bar.style.width = bar.getAttribute("data-fill") + "%";
      });
    }, 400);
  });

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 480) backToTop.classList.add("is-visible");
    else backToTop.classList.remove("is-visible");
  });

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");

  function setError(fieldId, message) {
    var errorEl = document.getElementById(fieldId + "Error");
    if (errorEl) errorEl.textContent = message || "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var message = document.getElementById("message");
    var valid = true;

    setError("name", "");
    setError("email", "");
    setError("message", "");

    if (!name.value.trim()) {
      setError("name", "Please enter your name.");
      valid = false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value.trim())) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    }

    if (!message.value.trim() || message.value.trim().length < 10) {
      setError("message", "Message should be at least 10 characters.");
      valid = false;
    }

    if (!valid) {
      statusEl.textContent = "";
      return;
    }

    /* No backend is wired up — this is a static site.
       Replace this block with a fetch() call to your form
       endpoint (Formspree, Netlify Forms, etc.) when ready. */
    statusEl.textContent = "Thanks, " + name.value.trim().split(" ")[0] + " — your message is ready to send. Connect a form backend (e.g. Formspree) to deliver it.";
    form.reset();
  });
})();
