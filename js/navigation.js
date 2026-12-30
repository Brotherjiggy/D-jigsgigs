
document.addEventListener("DOMContentLoaded", () => {

  const header = document.getElementById("siteHeader");
  const menu = document.getElementById("mainNav");
  const toggle = document.getElementById("menuToggle");
  const progress = document.getElementById("navProgress");

  if (!header || !menu) return;

  let previousScroll = window.scrollY;
  let ticking = false;

  const mobileBreakpoint = 950;

  // SMART SCROLL NAVIGATION

  function updateNavigation() {

    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      header.classList.add("nav-scrolled");
    } else {
      header.classList.remove("nav-scrolled");
    }

    if (currentScroll > previousScroll && currentScroll > 160) {
      header.classList.add("nav-hidden");
      closeMenu();
    } else if (currentScroll < previousScroll) {
      header.classList.remove("nav-hidden");
    }

    if (currentScroll < 30) {
      header.classList.remove("nav-hidden");
    }

    previousScroll = currentScroll;

    // PAGE SCROLL PROGRESS

    const pageHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = pageHeight > 0
      ? (currentScroll / pageHeight) * 100
      : 0;

    if (progress) {
      progress.style.width = Math.min(100, percentage) + "%";
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {

    if (!ticking) {
      window.requestAnimationFrame(updateNavigation);
      ticking = true;
    }

  }, { passive: true });

  // MOBILE MENU

  function openMenu() {
    menu.classList.add("nav-open");

    if (toggle) {
      toggle.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close navigation menu");
    }
  }

  function closeMenu() {
    menu.classList.remove("nav-open");

    if (toggle) {
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    }
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      if (menu.classList.contains("nav-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  // CLOSE MENU AFTER SELECTING A LINK

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // CLOSE MENU WHEN CLICKING OUTSIDE

  document.addEventListener("click", event => {
    if (
      !menu.contains(event.target) &&
      toggle &&
      !toggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // CLOSE MENU WITH ESCAPE KEY

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // ACTIVE PAGE DETECTION

  const currentPath = window.location.pathname
    .replace(/\/+$/, "")
    .toLowerCase();

  menu.querySelectorAll("a.nav-link").forEach(link => {

    const linkUrl = new URL(link.href);

    const linkPath = linkUrl.pathname
      .replace(/\/+$/, "")
      .toLowerCase();

    const isHome =
      (currentPath === "" || currentPath.endsWith("/index.html")) &&
      (linkPath === "" || linkPath.endsWith("/index.html"));

    if (currentPath === linkPath || isHome) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }

  });

  // DESKTOP MAGNETIC HOVER MOVEMENT

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    menu.querySelectorAll(".nav-link").forEach(link => {

      link.addEventListener("mousemove", event => {

        if (window.innerWidth <= mobileBreakpoint) return;

        const rect = link.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const moveX = (x - rect.width / 2) * 0.08;
        const moveY = (y - rect.height / 2) * 0.08;

        link.style.transform =
          `translate(${moveX}px, ${moveY - 2}px)`;

      });

      link.addEventListener("mouseleave", () => {
        link.style.transform = "";
      });

    });

  }

  // CLOSE MOBILE MENU WHEN SCREEN SIZE CHANGES

  window.addEventListener("resize", () => {
    if (window.innerWidth > mobileBreakpoint) {
      closeMenu();
    }
  });

  updateNavigation();

});
