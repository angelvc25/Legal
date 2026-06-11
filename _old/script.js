// Navbar scroll
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  }
});

// Advanced Scroll Animations (Reveal)
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // Opt-out of observing after reveal to save resources (GSAP once:true behavior)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15, // Elements start revealing when 15% is visible
    rootMargin: "0px 0px -50px 0px", // Trigger slightly before it hits the bottom
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Counter animation
const counters = document.querySelectorAll(".counter");
const counterSpeed = 200;

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const updateCount = () => {
          const target = +counter.getAttribute("data-target");
          const count = +counter.innerText;
          const inc = target / counterSpeed;
          if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 20);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();
        counterObserver.unobserve(counter);
      }
    });
  },
  { threshold: 1 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// Año dinámico
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Hero Startup Animation Orchestration
window.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");
  const navbar = document.getElementById("navbar");
  const heroContent = document.querySelector(".hero-content");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll("#nav-links a");

  // Mobile Menu Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuToggle.innerHTML = navLinks.classList.contains("active") ? "&#10005;" : "&#8801;";
    });
  }

  // Close menu when a link is clicked
  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      if (menuToggle) menuToggle.innerHTML = "&#8801;";
    });
  });
  
  // Wait a moment for the initial load feel
  setTimeout(() => {
    if (hero) hero.classList.add("ready");
    
    // Wait for the hero transition (1.0s) to finish before showing anything else
    setTimeout(() => {
      if (navbar) navbar.classList.add("visible");
      if (heroContent) heroContent.classList.add("visible");
    }, 1000); 
  }, 400);

  // Navbar Scroll Effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Move Lenis to top for better availability
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  gsap.registerPlugin(ScrollTrigger);

  // Active Link Highlighting (Scroll Trigger based)
  const sections = document.querySelectorAll("section[id], header[id]");
  const navItems = document.querySelectorAll("nav a");

  sections.forEach(current => {
    ScrollTrigger.create({
      trigger: current,
      start: "top center",
      end: "bottom center",
      onEnter: () => updateNav(current.getAttribute("id")),
      onEnterBack: () => updateNav(current.getAttribute("id")),
    });
  });

  function updateNav(id) {
    if (!id) return;
    navItems.forEach(item => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${id}`) {
        item.classList.add("active");
      }
    });
  }

  gsap.registerPlugin(ScrollTrigger);

  // Re-initialize hero animations or other scroll-dependent elements if needed
  ScrollTrigger.refresh();
});
