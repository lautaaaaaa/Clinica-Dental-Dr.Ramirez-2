/* =======================================================
   CLÍNICA DENTAL DR. RAMÓN A. RAMÍREZ OTERO — main.js
   IIFE pattern — no ES modules — compatible with file://
   Cache-bust: ?v=20260526
   ======================================================= */
(function () {
  "use strict";

  /* ── Error wrapper ─────────────────────────────────── */
  function safe(fn, name) {
    try { fn(); }
    catch (e) { console.warn("[" + name + "]", e); }
  }

  /* ── Boot ──────────────────────────────────────────── */
  function boot() {
    safe(initNav,        "initNav");
    safe(initScrollReveal,"initScrollReveal");
    safe(initCountUp,    "initCountUp");
    safe(initBeforeAfter,"initBeforeAfter");
    safe(initCalendar,   "initCalendar");
    safe(initSmoothScroll,"initSmoothScroll");
    safe(initMobileMenu, "initMobileMenu");
    safe(initBookingButtons,"initBookingButtons");
  }

  document.addEventListener("DOMContentLoaded", boot);

  /* ── NAV: solidify on scroll ───────────────────────── */
  function initNav() {
    var nav = document.querySelector(".nav");
    if (!nav) return;

    function update() {
      if (window.scrollY > 40) {
        nav.classList.add("is-solid");
      } else {
        nav.classList.remove("is-solid");
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ── MOBILE MENU ────────────────────────────────────── */
  function initMobileMenu() {
    var burger = document.querySelector(".nav__burger");
    var mobileMenu = document.querySelector(".nav__mobile");
    if (!burger || !mobileMenu) return;

    burger.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ── SMOOTH SCROLL for anchor links ────────────────── */
  function initSmoothScroll() {
    var navOffset = 80;
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({
        top: top,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    });
  }

  /* ── SCROLL REVEAL (IntersectionObserver) ──────────── */
  function initScrollReveal() {
    var reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -2% 0px" });

    reveals.forEach(function (el) { io.observe(el); });

    /* Safety timeout: reveal anything still hidden after 6s */
    setTimeout(function () {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("is-visible");
        }
      });
    }, 6000);
  }

  /* ── COUNT-UP NUMBERS ───────────────────────────────── */
  function initCountUp() {
    var counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);

        var target  = parseFloat(el.dataset.countTo);
        var suffix  = el.dataset.suffix || "";
        var prefix  = el.dataset.prefix || "";
        var decimals = (target % 1 !== 0) ? 1 : 0;
        var duration = 1800;
        var start    = null;

        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / duration, 1);
          /* Ease out cubic */
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = target * eased;
          el.textContent = prefix + current.toFixed(decimals) + suffix;
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = prefix + target.toFixed(decimals) + suffix;
        }

        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { io.observe(el); });
  }

  /* ── BEFORE / AFTER SLIDER ──────────────────────────── */
  function initBeforeAfter() {
    var container = document.querySelector(".ba-container");
    if (!container) return;

    var isDragging = false;

    function setPos(clientX) {
      var rect = container.getBoundingClientRect();
      var pct  = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(4, Math.min(96, pct));
      container.style.setProperty("--clip-pos", pct + "%");
    }

    /* Mouse */
    container.addEventListener("mouseover", function (e) {
      if (!container.contains(e.relatedTarget)) container.style.cursor = "ew-resize";
    });
    container.addEventListener("mousedown", function (e) {
      isDragging = true;
      setPos(e.clientX);
      e.preventDefault();
    });
    document.addEventListener("mouseup",   function () { isDragging = false; });
    document.addEventListener("mousemove", function (e) {
      if (isDragging) setPos(e.clientX);
    });

    /* Touch */
    container.addEventListener("touchstart", function (e) {
      isDragging = true;
      setPos(e.touches[0].clientX);
    }, { passive: true });
    document.addEventListener("touchend", function () { isDragging = false; });
    document.addEventListener("touchmove", function (e) {
      if (isDragging) setPos(e.touches[0].clientX);
    }, { passive: true });
  }

  /* ── CALENDAR ────────────────────────────────────────── */
  function initCalendar() {
    /* Calendar is static HTML — JS just adds click feedback */
    var availDays = document.querySelectorAll(".cal__day--available");
    availDays.forEach(function (day) {
      day.addEventListener("click", function () {
        availDays.forEach(function (d) { d.style.background = ""; d.style.color = ""; d.style.fontWeight = ""; });
        day.style.background = "var(--accent)";
        day.style.color = "white";
        day.style.fontWeight = "700";
      });
    });
  }

  /* ── BOOKING BUTTONS (show 'próximamente') ──────────── */
  function initBookingButtons() {
    document.querySelectorAll("[data-book]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        showToast("Sistema de citas en línea próximamente. Llámanos: (787) 269-8822");
      });
    });
  }

  /* ── TOAST HELPER ───────────────────────────────────── */
  function showToast(msg) {
    var existing = document.querySelector(".dr-toast");
    if (existing) existing.remove();

    var toast = document.createElement("div");
    toast.className = "dr-toast";
    toast.textContent = msg;
    toast.style.cssText = [
      "position:fixed", "bottom:6rem", "left:50%",
      "transform:translateX(-50%)",
      "background:rgba(26,43,60,0.95)",
      "color:white",
      "padding:1rem 1.5rem",
      "border-radius:12px",
      "font-size:0.9rem",
      "max-width:calc(100vw - 3rem)",
      "text-align:center",
      "z-index:9999",
      "box-shadow:0 8px 32px rgba(26,43,60,0.30)",
      "backdrop-filter:blur(12px)",
      "animation:toastIn 0.3s ease-out"
    ].join(";");

    /* Inject animation keyframe once */
    if (!document.getElementById("toast-style")) {
      var s = document.createElement("style");
      s.id = "toast-style";
      s.textContent = "@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}";
      document.head.appendChild(s);
    }

    document.body.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s";
      setTimeout(function () { toast.remove(); }, 350);
    }, 4000);
  }

})();
