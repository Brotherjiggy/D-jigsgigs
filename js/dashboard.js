
document.addEventListener("DOMContentLoaded", function () {

  // DEMONSTRATION ACCOUNT DATA
  // Production data will come from the authenticated backend.

  const customer = {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    walletBalance: 250,
    totalOrders: 12,
    pendingOrders: 2,
    rewardPoints: 2450,
    membership: "Silver"
  };

  // CUSTOMER INFORMATION
  const fullName = customer.firstName + " " + customer.lastName;
  const initials = (customer.firstName[0] + customer.lastName[0]).toUpperCase();

  const elements = {
    welcomeName: document.getElementById("welcomeName"),
    sidebarName: document.getElementById("sidebarName"),
    topbarName: document.getElementById("topbarName"),
    profileName: document.getElementById("profileName"),
    profileEmail: document.getElementById("profileEmail"),
    sidebarAvatar: document.getElementById("sidebarAvatar"),
    topbarAvatar: document.getElementById("topbarAvatar"),
    walletBalance: document.getElementById("walletBalance"),
    totalOrders: document.getElementById("totalOrders"),
    pendingOrders: document.getElementById("pendingOrders"),
    rewardPoints: document.getElementById("rewardPoints"),
    dashboardYear: document.getElementById("dashboardYear")
  };

  if (elements.welcomeName) {
    elements.welcomeName.textContent = customer.firstName;
  }

  if (elements.sidebarName) {
    elements.sidebarName.textContent = fullName;
  }

  if (elements.topbarName) {
    elements.topbarName.textContent = fullName;
  }

  if (elements.profileName) {
    elements.profileName.textContent = fullName;
  }

  if (elements.profileEmail) {
    elements.profileEmail.textContent = customer.email;
  }

  if (elements.sidebarAvatar) {
    elements.sidebarAvatar.textContent = initials;
  }

  if (elements.topbarAvatar) {
    elements.topbarAvatar.textContent = initials;
  }

  if (elements.walletBalance) {
    elements.walletBalance.textContent =
      "$" + customer.walletBalance.toFixed(2);
  }

  if (elements.totalOrders) {
    elements.totalOrders.textContent = customer.totalOrders;
  }

  if (elements.pendingOrders) {
    elements.pendingOrders.textContent = String(
      customer.pendingOrders
    ).padStart(2, "0");
  }

  if (elements.rewardPoints) {
    elements.rewardPoints.textContent =
      customer.rewardPoints.toLocaleString("en-US");
  }

  if (elements.dashboardYear) {
    elements.dashboardYear.textContent =
      new Date().getFullYear();
  }

  // MOBILE SIDEBAR
  const sidebar = document.getElementById("dashboardSidebar");
  const toggle = document.getElementById("sidebarToggle");
  const overlay = document.getElementById("dashboardOverlay");

  function closeSidebar() {
    if (!sidebar || !toggle || !overlay) return;

    sidebar.classList.remove("open");
    overlay.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
  }

  function openSidebar() {
    if (!sidebar || !toggle || !overlay) return;

    sidebar.classList.add("open");
    overlay.classList.add("active");
    toggle.setAttribute("aria-expanded", "true");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (sidebar.classList.contains("open")) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeSidebar);
  }

  document.querySelectorAll(".dashboard-nav-link").forEach(function (link) {
    link.addEventListener("click", closeSidebar);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeSidebar();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 850) {
      closeSidebar();
    }
  });

  // WALLET ACTIONS
  const depositButton = document.getElementById("depositButton");
  const withdrawButton = document.getElementById("withdrawButton");
  const walletNotice = document.getElementById("walletNotice");

  function showWalletNotice(message) {
    if (!walletNotice) return;

    walletNotice.textContent = message;
    walletNotice.style.color = "#b6ff4a";
  }

  if (depositButton) {
    depositButton.addEventListener("click", function () {
      showWalletNotice(
        "Deposit functionality will be available after payment provider integration."
      );
    });
  }

  if (withdrawButton) {
    withdrawButton.addEventListener("click", function () {
      showWalletNotice(
        "Withdrawals will require an eligible verified account and secure payout integration."
      );
    });
  }

});
