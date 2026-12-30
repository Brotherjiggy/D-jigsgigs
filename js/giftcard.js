

const giftBrand = document.getElementById("giftBrand");
const giftCountry = document.getElementById("giftCountry");
const giftType = document.getElementById("giftType");
const giftAmount = document.getElementById("giftAmount");
const giftEstimate = document.getElementById("giftEstimate");
const rateMessage = document.getElementById("rateMessage");
const calculateRate = document.getElementById("calculateRate");

// Demonstration rates only.
// These values are NOT live market rates.
const demoRates = {
  apple: {
    US: 0.75,
    UK: 0.70,
    CA: 0.68,
    AU: 0.65
  },
  amazon: {
    US: 0.78,
    UK: 0.72,
    CA: 0.70,
    AU: 0.67
  },
  steam: {
    US: 0.73,
    UK: 0.69,
    CA: 0.66,
    AU: 0.64
  },
  google: {
    US: 0.70,
    UK: 0.66,
    CA: 0.63,
    AU: 0.61
  },
  itunes: {
    US: 0.74,
    UK: 0.69,
    CA: 0.66,
    AU: 0.63
  }
};

function calculateGiftCardEstimate() {
  const amount = Number(giftAmount.value);

  if (!Number.isFinite(amount) || amount <= 0) {
    giftEstimate.textContent = "$0.00";
    rateMessage.textContent = "Please enter a valid card denomination.";
    return;
  }

  const brand = giftBrand.value;
  const country = giftCountry.value;

  let rate = demoRates[brand][country];

  // Illustrative physical-card adjustment.
  if (giftType.value === "physical") {
    rate -= 0.03;
  }

  const estimate = amount * rate;

  giftEstimate.textContent = "$" + estimate.toFixed(2);

  rateMessage.textContent =
    "Demonstration calculation only. Final value requires verification.";
}

calculateRate.addEventListener("click", calculateGiftCardEstimate);

giftAmount.addEventListener("input", () => {
  if (giftAmount.value) {
    calculateGiftCardEstimate();
  } else {
    giftEstimate.textContent = "$0.00";
    rateMessage.textContent =
      "Enter your card denomination to calculate an estimate.";
  }
});

giftBrand.addEventListener("change", calculateGiftCardEstimate);
giftCountry.addEventListener("change", calculateGiftCardEstimate);
giftType.addEventListener("change", calculateGiftCardEstimate);
