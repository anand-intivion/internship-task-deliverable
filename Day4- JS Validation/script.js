const form = document.getElementById("account-form");
const successBanner = document.getElementById("success-banner");

const urlRegex = /^https?:\/\/([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

const wholeNumberRegex = /^[1-9]\d*$/;

const validators = {
  company(value) {
    const trimmed = value.trim();

    if (!trimmed) return "Company name is required.";

    if (trimmed.length < 2)
      return "Company name must be at least 2 characters.";

    return "";
  },

  website(value) {
    const trimmed = value.trim();

    if (!trimmed) return "Website URL is required.";

    if (!urlRegex.test(trimmed))
      return "Enter a valid URL starting with http:// or https:// (e.g., https://acme.com).";

    return "";
  },

  employees(value) {
    const trimmed = value.trim();

    if (!trimmed) return "Employee count is required.";

    if (!wholeNumberRegex.test(trimmed))
      return "Must be a whole number without decimals or symbols.";

    const num = Number(trimmed);

    if (num < 1 || num > 100000)
      return "Employee count must be between 1 and 100,000.";

    return "";
  },

  industry(value) {
    if (!value) return "Please select an industry.";

    return "";
  },
};

function validateField(fieldName) {
  const input = document.getElementById(fieldName);

  const errorSpan = document.getElementById(`${fieldName}-error`);

  const errorMessage = validators[fieldName](input.value);

  errorSpan.textContent = errorMessage;

  input.classList.toggle("invalid", Boolean(errorMessage));

  input.classList.toggle("valid", !errorMessage);

  return !errorMessage;
}

Object.keys(validators).forEach((fieldName) => {
  const input = document.getElementById(fieldName);

  input.addEventListener("blur", () => {
    validateField(fieldName);
  });

  input.addEventListener("input", () => {
    successBanner.style.display = "none";

    validateField(fieldName);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const results = Object.keys(validators).map((fieldName) => {
    return validateField(fieldName);
  });

  const isFormValid = results.every(Boolean);

  if (!isFormValid) {
    const firstInvalid = form.querySelector(".invalid");

    if (firstInvalid) firstInvalid.focus();

    return;
  }

  successBanner.style.display = "block";

  form.reset();

  Object.keys(validators).forEach((fieldName) => {
    document.getElementById(fieldName).classList.remove("valid", "invalid");
  });
});
