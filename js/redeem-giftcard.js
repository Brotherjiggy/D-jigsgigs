
const redeemForm = document.getElementById("redeemForm");
const trackingForm = document.getElementById("trackingForm");

const submissionResult = document.getElementById("submissionResult");
const referenceNumber = document.getElementById("referenceNumber");

const trackingReference = document.getElementById("trackingReference");
const trackingResult = document.getElementById("trackingResult");

const displayReference = document.getElementById("displayReference");
const trackCreated = document.getElementById("trackCreated");

let demoTransaction = null;

function createReference() {
  return "DJG-" + Math.floor(100000 + Math.random() * 900000);
}

redeemForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!redeemForm.reportValidity()) return;

  demoTransaction = {
    reference: createReference(),
    brand: document.getElementById("brand").value,
    country: document.getElementById("country").value,
    type: document.getElementById("cardType").value,
    amount: document.getElementById("amount").value,
    email: document.getElementById("email").value,
    status: "Demo submitted"
  };

  referenceNumber.textContent = demoTransaction.reference;

  submissionResult.hidden = false;

  submissionResult.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

trackingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const enteredReference = trackingReference.value.trim().toUpperCase();

  if (
    !demoTransaction ||
    enteredReference !== demoTransaction.reference
  ) {
    trackingResult.hidden = true;
    alert("Reference not found in this browser session. Submit a demo request first.");
    return;
  }

  displayReference.textContent = demoTransaction.reference;
  trackingResult.hidden = false;
});

trackCreated.addEventListener("click", function() {
  trackingReference.value = demoTransaction.reference;

  trackingForm.requestSubmit();

  document.getElementById("tracking").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});
