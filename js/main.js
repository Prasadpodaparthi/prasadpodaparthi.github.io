(function () {
  const THEME_KEY = "portfolio-theme";
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const metaTheme = document.getElementById("meta-theme-color");

  function getTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.setAttribute("data-theme", "light");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "dark" ? "#121110" : "#f7f4ef",
      );
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-pressed",
        theme === "dark" ? "true" : "false",
      );
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      );
    }
  }

  if (themeToggle) {
    setTheme(getTheme());
    themeToggle.addEventListener("click", function () {
      setTheme(getTheme() === "dark" ? "light" : "dark");
    });
  }

  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const yearEl = document.getElementById("year");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox?.querySelector(".lightbox-img");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");
  const lightboxPrev = lightbox?.querySelector(".lightbox-prev");
  const lightboxNext = lightbox?.querySelector(".lightbox-next");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const header = document.querySelector(".site-header");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!motionQuery.matches) {
    document.documentElement.classList.add("js-motion");
    var sections = document.querySelectorAll("main .section");
    if (sections.length && "IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
      );
      sections.forEach(function (section) {
        revealObserver.observe(section);
      });
    } else {
      sections.forEach(function (section) {
        section.classList.add("is-visible");
      });
    }
  }

  function updateHeaderScrolled() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }

  updateHeaderScrolled();
  window.addEventListener("scroll", updateHeaderScrolled, { passive: true });

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setNavOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNavOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
  }

  var lightboxSlides = [];
  var lightboxSlideIndex = 0;
  var lightboxBaseAlt = "";
  var lightboxGalleryOpen = false;
  var CARD_SLIDESHOW_MS = 2000;
  var LIGHTBOX_AUTOPLAY_MS = 3000;
  var lightboxAutoplayTimer = null;
  var projectSlideStates = [];
  var CARD_IO_THRESHOLDS = (function () {
    var t = [];
    var i;
    for (i = 0; i <= 20; i++) {
      t.push(i / 20);
    }
    return t;
  })();

  var GALLERY_PRESETS = {
    "project-solitaire-202": [
      "Project-Solitaire-202/cbr_view 3.webp",
      "Project-Solitaire-202/cbr_view 1.webp",
      "Project-Solitaire-202/cbr_view 2.webp",
      "Project-Solitaire-202/bed view.webp",
      "Project-Solitaire-202/side view.webp",
      "Project-Solitaire-202/wadrobe.webp",
      "Project-Solitaire-202/mbr-2.webp",
      "Project-Solitaire-202/mbr-1.webp",
      "Project-Solitaire-202/mbr-3.webp",
      "Project-Solitaire-202/kitchen-1.webp",
      "Project-Solitaire-202/kitchen-2.webp",
      "Project-Solitaire-202/kitchen-3.webp",
      "Project-Solitaire-202/Living Room_Scene 3.webp",
      "Project-Solitaire-202/Living Room_Scene 2.webp",
      "Project-Solitaire-202/Living Room_Scene 9.webp",
      "Project-Solitaire-202/Living Room_Scene 8.webp",
      "Project-Solitaire-202/Living Room_Scene 7.webp",
      "Project-Solitaire-202/Living Room_Scene 10.webp",
      "Project-Solitaire-202/Living Room_Scene 6.webp",
      "Project-Solitaire-202/Living Room_Scene 5.webp",
      "Project-Solitaire-202/Living Room_Scene 4.webp",
      "Project-Solitaire-202/Living Room_Scene 1.webp",
    ],
    "rajam-duplex": [
      "Rajam-Duplex/1.jpeg",
      "Rajam-Duplex/2.jpeg",
      "Rajam-Duplex/3.jpeg",
      "Rajam-Duplex/4.jpeg",
      "Rajam-Duplex/5.jpeg",
      "Rajam-Duplex/6.jpeg",
      "Rajam-Duplex/7.jpeg",
      "Rajam-Duplex/8.jpeg",
      "Rajam-Duplex/9.jpeg",
      "Rajam-Duplex/10.jpeg",
      "Rajam-Duplex/11.jpeg",
      "Rajam-Duplex/12.jpeg",
      "Rajam-Duplex/13.jpeg",
      "Rajam-Duplex/14.jpeg",
      "Rajam-Duplex/15.jpeg",
      "Rajam-Duplex/16.jpeg",
      "Rajam-Duplex/17.jpeg",
      "Rajam-Duplex/18.jpeg",
      "Rajam-Duplex/19.jpeg",
      "Rajam-Duplex/20.jpeg",
      "Rajam-Duplex/21.jpeg",
      "Rajam-Duplex/22.jpeg",
      "Rajam-Duplex/23.jpeg",
    ],
    "chinthal-residence": [
      "chinthal-residence/pooja.webp",
      "chinthal-residence/gbr - 2.webp",
      "chinthal-residence/gbr - 1.webp",
      "chinthal-residence/DINING -2.webp",
      "chinthal-residence/VANITY.webp",
      "chinthal-residence/MBR-3.webp",
      "chinthal-residence/MBR-2.webp",
      "chinthal-residence/MBR-1.webp",
      "chinthal-residence/MBR-TV.webp",
      "chinthal-residence/KITCHEN.webp",
      "chinthal-residence/DINING.webp",
      "chinthal-residence/CBR - 2.webp",
      "chinthal-residence/CBR - 1.webp",
    ],
    "duplex-1": [
      "duplex-1/IMG-20260324-WA0008.jpg",
      "duplex-1/IMG-20260324-WA0009.jpg",
      "duplex-1/IMG-20260324-WA0010.jpg",
      "duplex-1/IMG-20260324-WA0011.jpg",
      "duplex-1/IMG-20260324-WA0012.jpg",
      "duplex-1/IMG-20260324-WA0013.jpg",
      "duplex-1/IMG-20260324-WA0014.jpg",
      "duplex-1/IMG-20260324-WA0015.jpg",
      "duplex-1/IMG-20260324-WA0016.jpg",
      "duplex-1/IMG-20260324-WA0017.jpg",
      "duplex-1/IMG-20260324-WA0018.jpg",
      "duplex-1/IMG-20260324-WA0019.jpg",
      "duplex-1/IMG-20260324-WA0020.jpg",
      "duplex-1/IMG-20260324-WA0021.jpg",
    ],
    "duplex-2": [
      "duplex-2/IMG-20251023-WA0003.jpg",
      "duplex-2/IMG-20251023-WA0004.jpg",
      "duplex-2/IMG-20251023-WA0019.jpg",
      "duplex-2/IMG-20251109-WA0006.jpg",
      "duplex-2/IMG-20251124-WA0038.jpg",
      "duplex-2/IMG-20251125-WA0000.jpg",
      "duplex-2/IMG-20251125-WA0005.jpg",
      "duplex-2/IMG-20251205-WA0023.jpg",
      "duplex-2/IMG-20251205-WA0025.jpg",
      "duplex-2/IMG-20251205-WA0026.jpg",
      "duplex-2/IMG-20251205-WA0034.jpg",
      "duplex-2/IMG-20251205-WA0040.jpg",
      "duplex-2/IMG-20251208-WA0000(1).jpg",
      "duplex-2/IMG-20251208-WA0001.jpg",
      "duplex-2/IMG-20251208-WA0002.jpg",
      "duplex-2/IMG-20251210-WA0000.jpg",
      "duplex-2/IMG-20251210-WA0001.jpg",
      "duplex-2/IMG-20260106-WA0008.jpg",
      "duplex-2/IMG-20260106-WA0009.jpg",
      "duplex-2/IMG-20260106-WA0010.jpg",
      "duplex-2/IMG-20260107-WA0050.jpg",
      "duplex-2/IMG-20251227-WA0022(1).jpg",
      "duplex-2/IMG-20260324-WA0022.jpg",
      "duplex-2/IMG-20260324-WA0024.jpg",
      "duplex-2/IMG-20260324-WA0023.jpg",
    ],
    commercial: [
      "commercial/IMG-20260328-WA0008.jpg",
      "commercial/IMG-20260328-WA0009.jpg",
      "commercial/IMG-20260328-WA0010.jpg",
      "commercial/IMG-20260328-WA0011.jpg",
      "commercial/IMG-20260328-WA0012.jpg",
      "commercial/IMG-20260328-WA0013.jpg",
      "commercial/IMG-20260328-WA0014.jpg",
      "commercial/IMG-20260328-WA0015.jpg",
    ],
    "duplex-3": [
      "duplex-3/IMG-20260329-WA0019.jpg",
      "duplex-3/IMG-20260329-WA0020.jpg",
      "duplex-3/IMG-20260329-WA0021.jpg",
      "duplex-3/IMG-20260329-WA0022.jpg",
      "duplex-3/IMG-20260329-WA0023.jpg",
      "duplex-3/IMG-20260329-WA0024.jpg",
      "duplex-3/IMG-20260329-WA0025.jpg",
      "duplex-3/IMG-20260329-WA0026.jpg",
      "duplex-3/IMG-20260329-WA0027.jpg",
      "duplex-3/IMG-20260329-WA0028.jpg",
      "duplex-3/IMG-20260329-WA0029.jpg",
      "duplex-3/IMG-20260329-WA0030.jpg",
      "duplex-3/IMG-20260329-WA0031.jpg",
      "duplex-3/IMG-20260329-WA0032.jpg",
      "duplex-3/IMG-20260329-WA0033.jpg",
      "duplex-3/IMG-20260329-WA0034.jpg",
      "duplex-3/IMG-20260329-WA0035.jpg",
      "duplex-3/IMG-20260329-WA0036.jpg",
    ],
  };

  function syncProjectCardSlideshows() {
    var i;
    var bestRatio = 0;
    var best = null;

    for (i = 0; i < projectSlideStates.length; i++) {
      if (projectSlideStates[i].ratio > bestRatio) {
        bestRatio = projectSlideStates[i].ratio;
        best = projectSlideStates[i];
      }
    }

    for (i = 0; i < projectSlideStates.length; i++) {
      var s = projectSlideStates[i];
      if (s.timer) {
        clearInterval(s.timer);
        s.timer = null;
      }
    }

    if (lightboxGalleryOpen || bestRatio < 0.001 || !best) {
      return;
    }

    if (best.hover) {
      return;
    }

    best.timer = setInterval(best.tick, CARD_SLIDESHOW_MS);
  }

  function refreshProjectSlideshows() {
    syncProjectCardSlideshows();
  }

  function setupProjectSlideshows() {
    projectSlideStates = [];

    document
      .querySelectorAll("[data-lightbox][data-lightbox-gallery]")
      .forEach(function (trigger) {
        var galleryId = trigger.getAttribute("data-lightbox-gallery");
        var slides = galleryId && GALLERY_PRESETS[galleryId];
        var img = trigger.querySelector("img");
        if (!slides || slides.length <= 1 || !img) return;

        var state = {
          trigger: trigger,
          slides: slides,
          img: img,
          idx: 0,
          ratio: 0,
          timer: null,
          hover: false,
        };

        state.tick = function () {
          state.idx = (state.idx + 1) % slides.length;
          img.src = slides[state.idx];
          trigger.setAttribute("href", slides[state.idx]);
        };

        projectSlideStates.push(state);

        trigger.addEventListener("mouseenter", function () {
          state.hover = true;
          syncProjectCardSlideshows();
        });
        trigger.addEventListener("mouseleave", function () {
          state.hover = false;
          syncProjectCardSlideshows();
        });

        if ("IntersectionObserver" in window) {
          var io = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                if (entry.target === trigger) {
                  state.ratio = entry.intersectionRatio;
                }
              });
              syncProjectCardSlideshows();
            },
            { threshold: CARD_IO_THRESHOLDS, rootMargin: "0px 0px -8% 0px" },
          );
          io.observe(trigger);
        }
      });

    if (!("IntersectionObserver" in window) && projectSlideStates.length) {
      projectSlideStates[0].ratio = 1;
      projectSlideStates.forEach(function (s, idx) {
        if (idx > 0) s.ratio = 0;
      });
    }

    syncProjectCardSlideshows();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setNavOpen(false);
      closeLightbox();
    }
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightboxUser(-1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightboxUser(1);
    }
  });

  function parseSlidesAttr(raw) {
    if (!raw || typeof raw !== "string") return null;
    var parts = raw
      .split("|")
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    return parts.length ? parts : null;
  }

  function updateLightboxSlide() {
    if (!lightbox || !lightboxImg) return;
    var src = lightboxSlides[lightboxSlideIndex];
    if (!src) return;
    lightboxImg.src = src;
    lightboxImg.alt =
      lightboxSlides.length > 1
        ? lightboxBaseAlt +
          " (" +
          (lightboxSlideIndex + 1) +
          " of " +
          lightboxSlides.length +
          ")"
        : lightboxBaseAlt;
    if (lightboxCounter) {
      if (lightboxSlides.length > 1) {
        lightboxCounter.hidden = false;
        lightboxCounter.textContent =
          String(lightboxSlideIndex + 1) +
          " / " +
          String(lightboxSlides.length);
      } else {
        lightboxCounter.hidden = true;
        lightboxCounter.textContent = "";
      }
    }
    if (lightboxPrev) {
      lightboxPrev.hidden = lightboxSlides.length <= 1;
      lightboxPrev.disabled = lightboxSlides.length <= 1;
    }
    if (lightboxNext) {
      lightboxNext.hidden = lightboxSlides.length <= 1;
      lightboxNext.disabled = lightboxSlides.length <= 1;
    }
  }

  function stepLightbox(delta) {
    if (lightboxSlides.length <= 1) return;
    var n = lightboxSlides.length;
    lightboxSlideIndex = (lightboxSlideIndex + delta + n) % n;
    updateLightboxSlide();
  }

  function stopLightboxAutoplay() {
    if (lightboxAutoplayTimer) {
      clearInterval(lightboxAutoplayTimer);
      lightboxAutoplayTimer = null;
    }
  }

  function advanceLightboxAutoplay() {
    if (lightboxSlides.length <= 1) return;
    var n = lightboxSlides.length;
    lightboxSlideIndex = (lightboxSlideIndex + 1) % n;
    updateLightboxSlide();
  }

  function startLightboxAutoplay() {
    stopLightboxAutoplay();
    if (!lightbox || lightbox.hidden || lightboxSlides.length <= 1) return;
    lightboxAutoplayTimer = setInterval(
      advanceLightboxAutoplay,
      LIGHTBOX_AUTOPLAY_MS,
    );
  }

  function stepLightboxUser(delta) {
    stepLightbox(delta);
    startLightboxAutoplay();
  }

  function slideIndexMatchingSrc(list, src) {
    if (!src || !list.length) return 0;
    var i = list.indexOf(src);
    if (i >= 0) return i;
    var tail = src.split("/").pop() || src.split("\\").pop() || "";
    try {
      tail = decodeURIComponent(tail);
    } catch (e) {}
    for (var j = 0; j < list.length; j++) {
      if (list[j] === src) return j;
      var lt = list[j].split("/").pop() || "";
      if (lt === tail || src.indexOf(list[j]) !== -1 || src.endsWith(list[j]))
        return j;
    }
    return 0;
  }

  function openLightbox(src, alt, slides) {
    if (!lightbox || !lightboxImg) return;
    lightboxBaseAlt = alt || "";
    var list = slides && slides.length ? slides.slice() : src ? [src] : [];
    lightboxSlides = list;
    lightboxSlideIndex = 0;
    if (src && list.length > 1) {
      lightboxSlideIndex = slideIndexMatchingSrc(list, src);
    }
    updateLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxGalleryOpen = true;
    refreshProjectSlideshows();
    requestAnimationFrame(function () {
      requestAnimationFrame(startLightboxAutoplay);
    });
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    stopLightboxAutoplay();
    lightbox.hidden = true;
    lightboxImg.src = "";
    lightboxImg.alt = "";
    lightboxSlides = [];
    lightboxSlideIndex = 0;
    lightboxBaseAlt = "";
    if (lightboxCounter) {
      lightboxCounter.hidden = true;
      lightboxCounter.textContent = "";
    }
    if (lightboxPrev) {
      lightboxPrev.hidden = true;
    }
    if (lightboxNext) {
      lightboxNext.hidden = true;
    }
    document.body.style.overflow = "";
    lightboxGalleryOpen = false;
    refreshProjectSlideshows();
  }
  document.querySelectorAll(".back-top").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  });

  setupProjectSlideshows();

  document.querySelectorAll("[data-lightbox]").forEach(function (trigger) {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      const img = trigger.querySelector("img");
      const href = trigger.getAttribute("href");
      const src = href || (img && img.src);
      const alt = img && img.alt ? img.alt : "";
      const galleryId = trigger.getAttribute("data-lightbox-gallery");
      var slides = null;
      if (galleryId && GALLERY_PRESETS[galleryId]) {
        slides = GALLERY_PRESETS[galleryId];
      }
      if (!slides) {
        const slidesRaw = trigger.getAttribute("data-lightbox-slides");
        slides = parseSlidesAttr(slidesRaw);
      }
      if (src) openLightbox(src, alt, slides);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLightboxUser(-1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", function (e) {
      e.stopPropagation();
      stepLightboxUser(1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
})();
