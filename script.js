// Simple enhancements for the portfolio template

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close menu when clicking a link (mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Demo contact form handler (no real submit)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = contactForm.querySelector("#name");
    const emailInput = contactForm.querySelector("#email");
    const messageInput = contactForm.querySelector("#message");

    // Simple front-end validation
    let hasError = false;

    [nameInput, emailInput, messageInput].forEach((input) => {
      if (!input) return;

      const wrapper = input.closest(".form-row");
      const existingError = wrapper.querySelector(".error-text");
      if (existingError) existingError.remove();

      if (!input.value.trim()) {
        hasError = true;
        const error = document.createElement("div");
        error.className = "error-text";
        error.textContent = "This field is required.";
        wrapper.appendChild(error);
      }
    });

    if (hasError) return;

    alert(
      "Thanks for your message! This is a demo form – wire it up to your own backend or a form service to make it live."
    );

    contactForm.reset();
  });
}


