(function () {
  "use strict";

  /* Theme Toggle (synchronized localStorage key with yum1k4.github.io) */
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

  /* Native Print / Save as PDF */
  var printBtn = document.getElementById("print-button");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  /* Mobile Menu Drawer */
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
})();
