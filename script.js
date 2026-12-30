
document.addEventListener("DOMContentLoaded", () => {
  // Current year
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  function closeMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      document.body.classList.toggle("menu-open", isOpen);
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) {
        closeMenu();
      }
    });
  }

  // Announcement close button
  const announcement = document.querySelector(".announcement");
  const announcementClose = document.querySelector(".announcement-close");

  if (announcement && announcementClose) {
    announcementClose.addEventListener("click", () => {
      announcement.remove();
    });
  }

  // Gift card estimate preview
  const giftBrand = document.getElementById("giftBrand");
  const giftAmount = document.getElementById("giftAmount");
  const giftEstimate = document.getElementById("giftEstimate");

  function updateGiftEstimate() {
    if (!giftBrand || !giftAmount || !giftEstimate) return;

    const amount = Number(giftAmount.value);
    const rate = Number(giftBrand.value);

    if (!Number.isFinite(amount) || amount <= 0) {
      giftEstimate.textContent = "$0.00";
      return;
    }

    const safeAmount = Math.min(amount, 10000);
    const estimate = safeAmount * rate;

    giftEstimate.textContent = estimate.toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });
  }

  if (giftBrand && giftAmount) {
    giftBrand.addEventListener("change", updateGiftEstimate);
    giftAmount.addEventListener("input", updateGiftEstimate);
    updateGiftEstimate();
  }

  // Smooth scrolling for links to sections on this page
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "start"
        });

        closeMenu();
      }
    });
  });
});
