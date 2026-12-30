
document.addEventListener("DOMContentLoaded", function () {

  // DEMO ACCOUNT DATA
  // These values will eventually come from the backend.
  const demoPoints = 2450;

  const pointsBalance = document.getElementById("pointsBalance");
  const redemptionBalance = document.getElementById("redemptionBalance");
  const currentTier = document.getElementById("currentTier");
  const progressPercent = document.getElementById("progressPercent");
  const tierProgressBar = document.getElementById("tierProgressBar");
  const tierMessage = document.getElementById("tierMessage");

  const rewardChoice = document.getElementById("rewardChoice");
  const redeemButton = document.getElementById("redeemButton");
  const redemptionMessage = document.getElementById("redemptionMessage");

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  function formatPoints(points) {
    return points.toLocaleString("en-US");
  }

  function getMembership(points) {

    if (points >= 10000) {
      return {
        name: "Platinum Member",
        next: null,
        progress: 100,
        message: "You've reached Platinum membership."
      };
    }

    if (points >= 4000) {
      const progress = ((points - 4000) / 6000) * 100;

      return {
        name: "Gold Member",
        next: 10000,
        progress,
        message: formatPoints(10000 - points) + " points remaining to reach Platinum."
      };
    }

    if (points >= 1000) {
      const progress = ((points - 1000) / 3000) * 100;

      return {
        name: "Silver Member",
        next: 4000,
        progress,
        message: formatPoints(4000 - points) + " points remaining to reach Gold."
      };
    }

    const progress = (points / 1000) * 100;

    return {
      name: "Starter Member",
      next: 1000,
      progress,
      message: formatPoints(1000 - points) + " points remaining to reach Silver."
    };
  }

  function updateRewardsDashboard() {

    const membership = getMembership(demoPoints);

    if (pointsBalance) {
      pointsBalance.textContent = formatPoints(demoPoints);
    }

    if (redemptionBalance) {
      redemptionBalance.textContent =
        formatPoints(demoPoints) + " points";
    }

    if (currentTier) {
      currentTier.textContent = membership.name;
    }

    if (progressPercent) {
      progressPercent.textContent =
        Math.round(membership.progress) + "%";
    }

    if (tierProgressBar) {
      tierProgressBar.style.width =
        Math.min(100, membership.progress) + "%";
    }

    if (tierMessage) {
      tierMessage.textContent = membership.message;
    }
  }

  updateRewardsDashboard();

  // DEMO REDEMPTION PREVIEW
  if (redeemButton && rewardChoice && redemptionMessage) {

    redeemButton.addEventListener("click", function () {

      const requiredPoints = Number(rewardChoice.value);

      if (demoPoints < requiredPoints) {
        redemptionMessage.textContent =
          "You do not have enough demo points for this reward.";

        redemptionMessage.style.color = "#ff9c9c";
        return;
      }

      redemptionMessage.textContent =
        "Great! You have enough points for this reward. " +
        "This is only a preview; no points have been deducted.";

      redemptionMessage.style.color = "#b6ff4a";

    });

  }

});
