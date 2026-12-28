const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector(".password-toggle");
const submitButton = document.querySelector(".submit-button");
const toast = document.querySelector("#toast");

function setError(input, message) {
  const field = input.closest(".field");
  const error = field.querySelector(".field-error");
  field.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", Boolean(message));
  error.textContent = message;
}

function validateEmail() {
  const value = emailInput.value.trim();

  if (!value) {
    setError(emailInput, "Veuillez entrer votre adresse e-mail.");
    return false;
  }

  if (!emailInput.validity.valid) {
    setError(emailInput, "Veuillez entrer une adresse e-mail valide.");
    return false;
  }

  setError(emailInput, "");
  return true;
}

function validatePassword() {
  if (!passwordInput.value) {
    setError(passwordInput, "Veuillez entrer votre mot de passe.");
    return false;
  }

  if (passwordInput.value.length < 6) {
    setError(passwordInput, "Le mot de passe doit contenir au moins 6 caractères.");
    return false;
  }

  setError(passwordInput, "");
  return true;
}

passwordToggle.addEventListener("click", () => {
  const showPassword = passwordInput.type === "password";
  passwordInput.type = showPassword ? "text" : "password";
  passwordToggle.setAttribute("aria-pressed", String(showPassword));
  passwordToggle.setAttribute("aria-label", showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe");
});

emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
emailInput.addEventListener("input", () => {
  if (emailInput.closest(".field").classList.contains("invalid")) validateEmail();
});
passwordInput.addEventListener("input", () => {
  if (passwordInput.closest(".field").classList.contains("invalid")) validatePassword();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailIsValid = validateEmail();
  const passwordIsValid = validatePassword();

  if (!emailIsValid || !passwordIsValid) {
    (emailIsValid ? passwordInput : emailInput).focus();
    return;
  }

  submitButton.classList.add("loading");

  window.setTimeout(() => {
    submitButton.classList.remove("loading");
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3000);
  }, 700);
});