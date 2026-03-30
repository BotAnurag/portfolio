// Dynamic year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Nav — scroll styling
const nav = document.getElementById("nav");
if (nav) {
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Nav — mobile toggle
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // Close on link click
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Contact form — validation & demo submit
const form = document.getElementById("contact-form");

if (form) {
  const fields = [
    {
      id: "name",
      errorId: "name-error",
      validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    },
    {
      id: "email",
      errorId: "email-error",
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
          ? ""
          : "Please enter a valid email address.",
    },
    {
      id: "message",
      errorId: "message-error",
      validate: (v) =>
        v.trim().length >= 10
          ? ""
          : "Please enter a message (at least 10 characters).",
    },
  ];

  const getEl = (id) => document.getElementById(id);
  const setError = (field, msg) => {
    const input = getEl(field.id);
    const err = getEl(field.errorId);
    if (input) input.classList.toggle("has-error", !!msg);
    if (err) err.textContent = msg;
  };

  // Live validation (on blur)
  fields.forEach((field) => {
    const input = getEl(field.id);
    if (input) {
      input.addEventListener("blur", () => {
        setError(field, field.validate(input.value));
      });
      input.addEventListener("input", () => {
        if (input.classList.contains("has-error")) {
          setError(field, field.validate(input.value));
        }
      });
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    fields.forEach((field) => {
      const input = getEl(field.id);
      const msg = input ? field.validate(input.value) : "Required.";
      setError(field, msg);
      if (msg) valid = false;
    });

    if (!valid) return;

    // Demo: simulate success
    const btn = document.getElementById("submit-btn");
    const success = document.getElementById("form-success");

    if (btn) {
      btn.disabled = true;
      btn.querySelector(".btn-label").textContent = "Sending…";
    }

    setTimeout(() => {
      form.reset();
      fields.forEach((field) => setError(field, ""));
      if (btn) {
        btn.disabled = false;
        btn.querySelector(".btn-label").textContent = "Send message";
      }
      if (success) {
        success.hidden = false;
        setTimeout(() => {
          success.hidden = true;
        }, 5000);
      }
    }, 900);
  });
}

// Subtle card entrance animations via IntersectionObserver
if ("IntersectionObserver" in window) {
  const cards = document.querySelectorAll(".skill-card, .project-card, .chip");

  cards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(16px)";
    card.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  cards.forEach((card) => observer.observe(card));
}
