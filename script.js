/* =========================================================
   Week 3: Portfolio Interactivity (script.js)
   Features:
   1. Dark / Light Mode Toggle with localStorage Persistence
   2. Contact Form Email Validation (Empty & Format Check)
   3. Scroll-Triggered Floating "Back to Top" Button
   ========================================================= */

// ---------------------------------------------------------
// FEATURE 1: Dark / Light Mode Toggle
// ---------------------------------------------------------
const rootElement = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");
const THEME_STORAGE_KEY = "portfolio-theme";

function applyTheme(theme) {
  const isLight = theme === "light";

  if (isLight) {
    rootElement.setAttribute("data-theme", "light");
    themeIcon.innerHTML = "&#9790;"; // Crescent moon icon
    themeLabel.textContent = "Dark Mode";
    themeToggleBtn.setAttribute("aria-label", "Switch to dark mode");
  } else {
    rootElement.removeAttribute("data-theme");
    themeIcon.innerHTML = "&#9728;"; // Sun icon
    themeLabel.textContent = "Light Mode";
    themeToggleBtn.setAttribute("aria-label", "Switch to light mode");
  }

  themeToggleBtn.setAttribute("aria-pressed", String(isLight));
}

// Restore saved user preference on page load (defaults to dark)
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
applyTheme(savedTheme);

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = rootElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
});

// ---------------------------------------------------------
// FEATURE 2: Contact Form Email Validation
// ---------------------------------------------------------
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const emailError = document.getElementById("email-error");
const formStatus = document.getElementById("form-status");

// Standard RFC-aligned email pattern (requires local@domain.tld)
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validateEmailField() {
  const rawEmail = emailInput.value.trim();

  if (rawEmail === "") {
    emailError.textContent = "Email address cannot be empty. Please enter your email.";
    emailInput.classList.add("input-error");
    emailInput.setAttribute("aria-invalid", "true");
    return false;
  }

  if (!EMAIL_PATTERN.test(rawEmail)) {
    emailError.textContent = "Invalid email format. Please use a valid address (e.g., name@example.com).";
    emailInput.classList.add("input-error");
    emailInput.setAttribute("aria-invalid", "true");
    return false;
  }

  emailError.textContent = "";
  emailInput.classList.remove("input-error");
  emailInput.setAttribute("aria-invalid", "false");
  return true;
}

// Real-time feedback while the user corrects an invalid email
emailInput.addEventListener("input", () => {
  if (emailInput.classList.contains("input-error")) {
    validateEmailField();
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevent page reload so validation runs cleanly

  const isEmailValid = validateEmailField();
  const userName = nameInput.value.trim();
  const userMessage = messageInput.value.trim();

  if (!isEmailValid) {
    formStatus.textContent = "Submission blocked: please fix the highlighted email error above.";
    formStatus.className = "form-status error";
    emailInput.focus();
    return;
  }

  if (userName === "" || userMessage === "") {
    formStatus.textContent = "Please fill in your Full Name and Message before submitting.";
    formStatus.className = "form-status error";
    return;
  }

  formStatus.textContent = `Thank you, ${userName}! Your message from ${emailInput.value.trim()} passed validation.`;
  formStatus.className = "form-status success";
  contactForm.reset();
});

// ---------------------------------------------------------
// FEATURE 3: Scroll-Triggered "Back to Top" Button
// ---------------------------------------------------------
const backToTopBtn = document.getElementById("back-to-top");
const SCROLL_THRESHOLD_PX = 300;

function updateBackToTopVisibility() {
  if (window.scrollY > SCROLL_THRESHOLD_PX) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility(); // Run once on load in case browser restores scroll position

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});