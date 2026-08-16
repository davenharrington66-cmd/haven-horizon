(() => {
  "use strict";

  /* ----------------------------------------------------------
     Hero video — one-line swap.
     Drop a direct .mp4/.webm URL (or a Reel-E export link that
     resolves to an actual video file) here and the placeholder
     "plat line" scene is replaced automatically. Leave blank to
     keep the placeholder.
  ---------------------------------------------------------- */
  const HERO_VIDEO_URL = "";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initHeroVideo() {
    if (!HERO_VIDEO_URL) return;
    const media = document.getElementById("hero-media");
    if (!media) return;

    const video = document.createElement("video");
    video.className = "hero-video";
    video.src = HERO_VIDEO_URL;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("aria-hidden", "true");

    media.prepend(video);
    media.classList.add("has-video");
  }

  function initHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initNavToggle() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function initReveal() {
    const targets = document.querySelectorAll(".reveal, .horizon-line");
    if (!targets.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initParallax() {
    if (reduceMotion) return;
    const hero = document.getElementById("top");
    const plat = document.querySelector(".hero-plat");
    if (!hero || !plat) return;

    const maxOffset = 90;
    let ticking = false;

    const update = () => {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const offset = Math.min(window.scrollY * 0.15, maxOffset);
        plat.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function initYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector(".btn-submit");
      const label = submitBtn.querySelector(".btn-label");
      const originalLabel = label.textContent;

      submitBtn.disabled = true;
      label.textContent = "Sending…";
      status.textContent = "";
      status.className = "form-status";

      try {
        const res = await fetch(
          "https://formsubmit.co/ajax/" + form.action.split("/").pop(),
          {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new FormData(form),
          }
        );
        if (!res.ok) throw new Error("Request failed");

        status.textContent = "Thanks — your inquiry is in. We'll be in touch within a business day.";
        status.classList.add("success");
        form.reset();
      } catch (err) {
        status.textContent = "Something went wrong sending that. Please email herringtondaven@gmail.com directly.";
        status.classList.add("error");
      } finally {
        submitBtn.disabled = false;
        label.textContent = originalLabel;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroVideo();
    initHeader();
    initNavToggle();
    initReveal();
    initParallax();
    initYear();
    initContactForm();
  });
})();
