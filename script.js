// ================= MOBILE MENU =================
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ================= SCROLL REVEAL =================
const revealElements = document.querySelectorAll(
  ".intro, .suite-card, .experience-item, .offer-card, .gallery img, .testimonials-content"
);

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();

    if (rect.top < triggerBottom) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ================= HERO PARALLAX =================
const hero = document.querySelector(".hero-bg");

window.addEventListener("scroll", () => {
  let offset = window.scrollY;
  hero.style.transform = `translateY(${offset * 0.3}px) scale(1.05)`;
});