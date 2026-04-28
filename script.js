const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const year = document.getElementById("year");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const revealElements = document.querySelectorAll(".scroll-reveal");
const scrollProgress = document.getElementById("scrollProgress");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const setActiveNav = () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.id;
    }
  });

  navAnchors.forEach((anchor) => {
    const href = anchor.getAttribute("href");
    anchor.classList.toggle("active", href === `#${currentSection}`);
  });
};

window.addEventListener("scroll", setActiveNav);
setActiveNav();

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Message sent successfully. I will contact you soon.";
    contactForm.reset();
  });
}

if (revealElements.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const elementDelay = entry.target.getAttribute("data-delay") || "0";
          entry.target.style.setProperty("--reveal-delay", `${elementDelay}ms`);
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}

const updateScrollEffects = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const currentScroll = window.scrollY;

  if (scrollProgress && maxScroll > 0) {
    const progressWidth = (currentScroll / maxScroll) * 100;
    scrollProgress.style.width = `${progressWidth}%`;
  }

  const parallaxY = Math.round(currentScroll * 0.15);
  document.body.style.backgroundPosition = `0 ${parallaxY}px`;
};

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();
