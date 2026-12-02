// Small, dependency-free interactions: reveal, subtle parallax, tilt and mailto form.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Reveal elements as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Progress line at the top of the page.
const progress = document.querySelector(".scroll-progress");
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${percent}%`;
    ticking = false;
  });
}, { passive: true });

// Restrained pointer tilt on cards and portrait. Disabled on touch/reduced-motion.
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (canHover && !reduceMotion) {
  document.querySelectorAll("[data-tilt]").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 8;
      element.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });

  // Gentle scroll parallax on the hero artwork.
  const parallax = document.querySelector("[data-parallax]");
  window.addEventListener("scroll", () => {
    const offset = Math.min(window.scrollY, 650);
    parallax.style.translate = `0 ${offset * 0.12}px`;
  }, { passive: true });
}

// Close mobile navigation after selecting a section.
const menuToggle = document.querySelector("#menu-toggle");
document.querySelectorAll(".navlinks a").forEach((link) => {
  link.addEventListener("click", () => { menuToggle.checked = false; });
});

// Functional contact form: opens the visitor's email app; no backend is configured.
document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(form.get("subject"));
  const body = encodeURIComponent(
    `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`
  );
  window.location.href = `mailto:1211aayushh@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
