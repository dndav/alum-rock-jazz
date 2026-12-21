document.addEventListener("DOMContentLoaded", () => {
  // Set current copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile navigation drawer
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("open");
    });

    // Close menu when a link is tapped on mobile
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("open");
      });
    });
  }

  // Lightbox for performance photography
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = btn.dataset.full || "";
      lightboxImg.alt = btn.querySelector("img")?.alt || "";
      if (lightboxCaption) lightboxCaption.textContent = btn.dataset.caption || "";
      lightbox.showModal();
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

  // Offline-safe contact form handler
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    formStatus.className = 'form-status'; // Reset to neutral
    formStatus.textContent = 'Sending...';
    const formData = new FormData(contactForm);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();

      if (result.success) {
        formStatus.className = 'form-status is-success';
        formStatus.textContent = 'Thank you! Your message has been sent.';
        contactForm.reset();
      } else {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = result.message || 'Something went wrong. Please try again.';
      }
    } catch (error) {
      formStatus.className = 'form-status is-error';
      formStatus.textContent = 'Network error. Please check your connection and try again.';
    }
  });
}
});