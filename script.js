// Portfolio interactions: theme toggle, project filtering, modal details and live form validation.

// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Light / dark mode using Vanilla JavaScript.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.body.classList.add("dark-mode");
updateThemeButton();

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const currentTheme = document.body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("portfolio-theme", currentTheme);
  updateThemeButton();
});

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

// Project filtering with jQuery .on() event handling.
$(document).on("click", ".filter-btn", function () {
  const selectedCategory = $(this).data("filter");
  $(".filter-btn").removeClass("active").attr("aria-pressed", "false");
  $(this).addClass("active").attr("aria-pressed", "true");

  let visibleCount = 0;
  $(".project-item").each(function () {
    const matches = selectedCategory === "all" || $(this).data("category") === selectedCategory;
    $(this).toggleClass("d-none", !matches);
    if (matches) visibleCount++;
  });
  $("#noProjects").toggleClass("d-none", visibleCount !== 0);
});

// Populate and open the Bootstrap project details modal.
$(document).on("click", ".project-details", function () {
  const button = $(this);
  $("#projectModalTitle").text(button.data("title"));
  $("#modalCategory").text(button.data("category"));
  $("#modalDescription").text(button.data("description"));
  bootstrap.Modal.getOrCreateInstance(document.getElementById("projectModal")).show();
});

// Real-time form validation with jQuery input events.
function validateField(field) {
  const input = $(field);
  const value = String(input.val()).trim();
  let valid = true;

  if (field.id === "contactName") valid = value.length >= 2;
  if (field.id === "contactEmail") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (field.id === "contactMessage") valid = value.length >= 10;

  input.toggleClass("is-valid", valid && value.length > 0);
  input.toggleClass("is-invalid", !valid);
  return valid;
}

$("#contactName, #contactEmail, #contactMessage").on("input blur", function () {
  validateField(this);
  $("#formSuccess").text("");
});

$("#contactForm").on("submit", function (event) {
  event.preventDefault();
  const fields = ["contactName", "contactEmail", "contactMessage"];
  const allValid = fields.map((id) => validateField(document.getElementById(id))).every(Boolean);

  if (allValid) {
    $("#formSuccess").text("All fields are valid. Your message is ready!");
    this.reset();
    $("#contactForm .form-control").removeClass("is-valid is-invalid");
  } else {
    $("#formSuccess").text("");
    $("#contactForm .is-invalid").first().trigger("focus");
  }
});
