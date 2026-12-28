// ---------- Quote form ----------
const form = document.querySelector("#quote-form");
const formStatus = document.querySelector("#form-status");
const fieldsToCheck = ["name", "phone", "email", "address"];
form.noValidate = true; // Use our messages instead of the browser's.

function wantsEmail() {
  return form.elements["Reply by"].value === "Email";
}

// Returns an error message, or "" when the answer is fine.
function findError(id) {
  const value = document.getElementById(id).value.trim();

  if (id === "name" && !value) return "Enter your name.";
  if (id === "address" && !value) return "Enter the job address, including the suburb.";

  if (id === "phone") {
    if (!value) return wantsEmail() ? "" : "Enter a phone number so we can call or text you.";
    const digits = value.replace(/[\s()-]/g, "");
    if (!/^\+?\d{8,15}$/.test(digits)) return "Check the phone number. Example: 0491 570 006.";
  }

  if (id === "email") {
    if (!value) return wantsEmail() ? "Enter an email address so we can reply." : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Check the email address. Example: name@example.com.";
  }
  return "";
}

function showError(id) {
  const message = findError(id);
  document.getElementById(id + "-error").textContent = message;
  document.getElementById(id).setAttribute("aria-invalid", message ? "true" : "false");
  return message;
}

// Shows "(optional)" beside whichever contact detail we don't need.
function updateOptional() {
  document.querySelector("#phone-optional").textContent = wantsEmail() ? "(optional)" : "";
  document.querySelector("#email-optional").textContent = wantsEmail() ? "" : "(optional)";
  document.querySelector("#phone").required = !wantsEmail();
  document.querySelector("#email").required = wantsEmail();
}

function hasBeenChecked(id) {
  return document.getElementById(id).hasAttribute("aria-invalid");
}

form.addEventListener("change", (event) => {
  if (event.target.name !== "Reply by") return;
  updateOptional();
  ["phone", "email"].filter(hasBeenChecked).forEach(showError);
});

// After an error shows, check again as the person fixes it.
form.addEventListener("input", (event) => {
  formStatus.textContent = "";
  if (fieldsToCheck.includes(event.target.id) && hasBeenChecked(event.target.id)) showError(event.target.id);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const badFields = fieldsToCheck.filter(showError);
  if (badFields.length > 0) {
    document.getElementById(badFields[0]).focus();
    return;
  }

  const lines = [];
  new FormData(form).forEach((value, label) => {
    if (value.trim()) lines.push(label + ": " + value.trim());
  });

  const emailAddress = document.querySelector("#email-link").textContent.trim();
  const subject = "Quote request: " + document.querySelector("#address").value.trim();
  window.location.href = "mailto:" + emailAddress +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(lines.join("\r\n"));

  // On a real site, this would say how to finish sending the request.
  formStatus.textContent = "The form works! This is a sample site, so there's no need to press Send.";
});

updateOptional();
