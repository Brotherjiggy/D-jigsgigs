
document.addEventListener("DOMContentLoaded", function () {

  // Password visibility controls
  document.querySelectorAll(".password-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      const target = document.getElementById(button.dataset.target);

      if (!target) return;

      const showing = target.type === "text";
      target.type = showing ? "password" : "text";
      button.textContent = showing ? "Show" : "Hide";
    });
  });

  function showError(input, errorElement, message) {
    if (input) input.setAttribute("aria-invalid", "true");
    if (errorElement) errorElement.textContent = message;
  }

  function clearError(input, errorElement) {
    if (input) input.removeAttribute("aria-invalid");
    if (errorElement) errorElement.textContent = "";
  }

  function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Registration form
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("fullName");
      const email = document.getElementById("registerEmail");
      const password = document.getElementById("registerPassword");
      const confirm = document.getElementById("confirmPassword");
      const terms = document.getElementById("acceptTerms");

      const feedback = document.getElementById("registerFeedback");

      const fields = [
        [name, "fullNameError"],
        [email, "registerEmailError"],
        [password, "registerPasswordError"],
        [confirm, "confirmPasswordError"]
      ];

      fields.forEach(function (item) {
        clearError(item[0], document.getElementById(item[1]));
      });

      clearError(null, document.getElementById("termsError"));
      feedback.textContent = "";
      feedback.className = "auth-feedback";

      let valid = true;

      if (name.value.trim().length < 2) {
        showError(
          name,
          document.getElementById("fullNameError"),
          "Please enter your full name."
        );
        valid = false;
      }

      if (!validEmail(email.value.trim())) {
        showError(
          email,
          document.getElementById("registerEmailError"),
          "Please enter a valid email address."
        );
        valid = false;
      }

      if (password.value.length < 8) {
        showError(
          password,
          document.getElementById("registerPasswordError"),
          "Password must contain at least 8 characters."
        );
        valid = false;
      }

      if (confirm.value !== password.value || !confirm.value) {
        showError(
          confirm,
          document.getElementById("confirmPasswordError"),
          "Your passwords do not match."
        );
        valid = false;
      }

      if (!terms.checked) {
        showError(
          null,
          document.getElementById("termsError"),
          "Please accept the Terms and Privacy Policy."
        );
        valid = false;
      }

      if (!valid) return;

      feedback.textContent =
        "Your form is valid. Account creation is not yet activated. " +
        "We'll connect this form to secure backend authentication next.";

      feedback.classList.add("success");
    });
  }

  // Login form
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const email = document.getElementById("loginEmail");
      const password = document.getElementById("loginPassword");
      const feedback = document.getElementById("loginFeedback");

      clearError(email, document.getElementById("loginEmailError"));
      clearError(password, document.getElementById("loginPasswordError"));

      feedback.textContent = "";
      feedback.className = "auth-feedback";

      let valid = true;

      if (!validEmail(email.value.trim())) {
        showError(
          email,
          document.getElementById("loginEmailError"),
          "Enter a valid email address."
        );
        valid = false;
      }

      if (!password.value) {
        showError(
          password,
          document.getElementById("loginPasswordError"),
          "Please enter your password."
        );
        valid = false;
      }

      if (!valid) return;

      feedback.textContent =
        "Your details have been entered. Secure sign-in is not yet connected.";

      feedback.classList.add("success");
    });
  }

});
