(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = typeof window.gsap !== "undefined";

  /* --------------------------------------------------------------------------
     Theme Toggle (Light default, Dark charcoal toggle, localStorage persisted)
     -------------------------------------------------------------------------- */
  var themeToggle = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  var themeIcon = document.getElementById("theme-icon");

  var SUN_PATH =
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<line x1="12" y1="2" x2="12" y2="4"></line>' +
    '<line x1="12" y1="20" x2="12" y2="22"></line>' +
    '<line x1="4.93" y1="4.93" x2="6.34" y2="6.34"></line>' +
    '<line x1="17.66" y1="17.66" x2="19.07" y2="19.07"></line>' +
    '<line x1="2" y1="12" x2="4" y2="12"></line>' +
    '<line x1="20" y1="12" x2="22" y2="12"></line>' +
    '<line x1="4.93" y1="19.07" x2="6.34" y2="17.66"></line>' +
    '<line x1="17.66" y1="6.34" x2="19.07" y2="4.93"></line>';

  var MOON_PATH = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';

  function applyTheme(theme) {
    var isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light" : "Dark";
    }
    if (themeIcon) {
      themeIcon.innerHTML = isDark ? SUN_PATH : MOON_PATH;
    }
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* ignore storage errors */
      }
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  function setMenuOpen(open, restoreFocus) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "Close" : "Menu";
    mobileMenu.hidden = !open;
    if (!open && restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded, false);
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenuOpen(false, false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        setMenuOpen(false, true);
      }
    });

    document.addEventListener("click", function (event) {
      if (
        !mobileMenu.hidden &&
        !mobileMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false, false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 840 && !mobileMenu.hidden) {
        setMenuOpen(false, false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Interactive DompetKu Product Stage
     -------------------------------------------------------------------------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".feature-tab"));
  var panel = document.getElementById("dompetku-panel");
  var stageImage = document.getElementById("stage-image");
  var stageCounter = document.getElementById("stage-counter");
  var stageCaption = document.getElementById("stage-caption");
  var prevBtn = document.getElementById("stage-prev");
  var nextBtn = document.getElementById("stage-next");
  var activeIndex = 0;

  function preloadScreens() {
    tabs.forEach(function (tab, i) {
      if (i === 0) return;
      var src = tab.getAttribute("data-src");
      if (!src) return;
      var img = new Image();
      img.src = src;
    });
  }

  function selectTab(index, moveFocus) {
    if (!tabs.length || !stageImage) return;
    var nextIdx = (index + tabs.length) % tabs.length;
    if (nextIdx === activeIndex && !moveFocus) return;
    activeIndex = nextIdx;

    tabs.forEach(function (tab, i) {
      var selected = i === activeIndex;
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected && moveFocus) {
        tab.focus();
      }
    });

    var currentTab = tabs[activeIndex];
    var src = currentTab.getAttribute("data-src");
    var alt = currentTab.getAttribute("data-alt");
    var label = currentTab.getAttribute("data-label");
    var counter = currentTab.getAttribute("data-index");

    if (panel) {
      panel.setAttribute("aria-labelledby", currentTab.id);
    }
    if (stageCounter && counter) {
      stageCounter.textContent = counter;
    }
    if (stageCaption && label) {
      stageCaption.textContent = label;
    }

    var swapImage = function () {
      stageImage.src = src;
      stageImage.alt = alt;
      if (hasGSAP && !prefersReducedMotion) {
        window.gsap.fromTo(
          stageImage,
          { opacity: 0.35, y: 12 },
          { opacity: 1, y: 0, duration: 0.34, ease: "power2.out", overwrite: true }
        );
      }
    };

    if (hasGSAP && !prefersReducedMotion) {
      window.gsap.killTweensOf(stageImage);
      swapImage();
    } else {
      swapImage();
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectTab(index, false);
    });

    tab.addEventListener("keydown", function (event) {
      var key = event.key;
      if (key === "ArrowDown" || key === "ArrowRight") {
        event.preventDefault();
        selectTab(index + 1, true);
      } else if (key === "ArrowUp" || key === "ArrowLeft") {
        event.preventDefault();
        selectTab(index - 1, true);
      } else if (key === "Home") {
        event.preventDefault();
        selectTab(0, true);
      } else if (key === "End") {
        event.preventDefault();
        selectTab(tabs.length - 1, true);
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      selectTab(activeIndex - 1, false);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      selectTab(activeIndex + 1, false);
    });
  }

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(preloadScreens);
  } else {
    window.setTimeout(preloadScreens, 300);
  }

  /* --------------------------------------------------------------------------
     Copy Email Button
     -------------------------------------------------------------------------- */
  var copyBtn = document.getElementById("copy-email");
  var copyFeedback = document.getElementById("copy-feedback");
  var copyTimer = null;

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function announceCopy(text, ok) {
    if (copyTimer) {
      window.clearTimeout(copyTimer);
    }
    if (ok) {
      if (copyBtn) copyBtn.textContent = "Email copied";
      if (copyFeedback) copyFeedback.textContent = "Copied " + text;
    } else if (copyFeedback) {
      copyFeedback.textContent = "Copy unavailable. Email: " + text;
    }
    copyTimer = window.setTimeout(function () {
      if (copyBtn) copyBtn.textContent = "Copy email";
      if (copyFeedback) copyFeedback.textContent = "";
    }, 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-copy") || "yumikasoftware@gmail.com";
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            announceCopy(email, true);
          })
          .catch(function () {
            announceCopy(email, fallbackCopy(email));
          });
      } else {
        announceCopy(email, fallbackCopy(email));
      }
    });
  }

  /* --------------------------------------------------------------------------
     Active Navigation Highlight via IntersectionObserver
     -------------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav a[href^="#"]'));
  if ("IntersectionObserver" in window && navLinks.length) {
    var sectionMap = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) sectionMap[id] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        if ((window.scrollY || document.documentElement.scrollTop) < 160) {
          navLinks.forEach(function (l) {
            l.removeAttribute("aria-current");
          });
          return;
        }
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeLink = sectionMap[entry.target.id];
          if (!activeLink) return;
          navLinks.forEach(function (l) {
            l.removeAttribute("aria-current");
          });
          activeLink.setAttribute("aria-current", "location");
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    window.addEventListener(
      "scroll",
      function () {
        if ((window.scrollY || document.documentElement.scrollTop) < 160) {
          navLinks.forEach(function (l) {
            l.removeAttribute("aria-current");
          });
        }
      },
      { passive: true }
    );

    Object.keys(sectionMap).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Progress Bar
     -------------------------------------------------------------------------- */
  var progressBar = document.getElementById("scroll-progress");
  function updateProgress() {
    if (!progressBar) return;
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  }
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  /* --------------------------------------------------------------------------
     GSAP + ScrollTrigger Motion Choreography (guarded by reduced motion)
     -------------------------------------------------------------------------- */
  if (hasGSAP && !prefersReducedMotion) {
    var gsap = window.gsap;
    var hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";
    if (hasScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Subtle hero entrance stagger
    gsap.from("[data-hero]", {
      opacity: 0,
      y: 20,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    if (hasScrollTrigger) {
      // Section header & column reveals
      gsap.utils.toArray("[data-reveal]").forEach(function (el) {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });

      // Staggered editorial lists and principle strips
      gsap.utils.toArray("[data-stagger]").forEach(function (container) {
        gsap.from(container.children, {
          opacity: 0,
          y: 18,
          duration: 0.48,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true
          }
        });
      });
    }
  }
})();
