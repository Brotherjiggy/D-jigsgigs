
const packageButtons = document.querySelectorAll(".select-package");
const packageSelect = document.getElementById("package");

packageButtons.forEach(button => {
  button.addEventListener("click", () => {
    packageSelect.value = button.dataset.package;

    document.getElementById("campaign-request").scrollIntoView({
      behavior: "smooth"
    });
  });
});

const campaignForm = document.getElementById("campaignForm");
const campaignResult = document.getElementById("campaignResult");
const campaignSummary = document.getElementById("campaignSummary");

campaignForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!campaignForm.reportValidity()) return;

  const brand = document.getElementById("businessName").value.trim();
  const platform = document.getElementById("platform").value;
  const goal = document.getElementById("goal").value;
  const selectedPackage = packageSelect.value;
  const details = document.getElementById("campaignDetails").value.trim();

  campaignSummary.textContent =
    `${brand} | Platform: ${platform} | Objective: ${goal} | ` +
    `Package: ${selectedPackage} | Brief: ${details}`;

  campaignResult.hidden = false;

  campaignResult.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});
