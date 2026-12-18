/* =========================================
   TEENA ARORA — PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // ELEMENTS
  const navbar = document.getElementById("navbar");
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const backToTop = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  const navItems = document.querySelectorAll(".nav-link");

  const sections = document.querySelectorAll("section[id]");

  const revealElements = document.querySelectorAll(".reveal");

  // =====================================
  // 1. MOBILE NAVIGATION
  // =====================================

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    document.body.classList.remove("menu-open");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );

    document.body.classList.toggle("menu-open", isOpen);
  });

  // Close menu after clicking a link

  navItems.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu when clicking outside

  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target) && navLinks.classList.contains("open")) {
      closeMenu();
    }
  });

  // Close menu with Escape key

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Close menu when switching to desktop layout

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });

  // =====================================
  // 2. NAVBAR SCROLL EFFECT
  // =====================================

  function updateNavbar() {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // =====================================
  // 3. SCROLL PROGRESS INDICATOR
  // =====================================

  function updateScrollProgress() {
    const scrollTop = window.scrollY;

    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

    scrollProgress.style.width = `${progress}%`;
  }

  // =====================================
  // 4. BACK TO TOP BUTTON
  // =====================================

  function updateBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // =====================================
  // 5. ACTIVE NAVIGATION LINK
  // =====================================

  function updateActiveLink() {
    const marker = window.scrollY + 150;

    let currentSection = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (marker >= sectionTop && marker < sectionBottom) {
        currentSection = section.id;
      }
    });

    navItems.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);
    });
  }

  // =====================================
  // 6. SCROLL REVEAL ANIMATIONS
  // =====================================

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("revealed");
    });
  }

  // =====================================
  // 7. PROJECT CARD STAGGER ANIMATION
  // =====================================

  const projectCards = document.querySelectorAll(".project-card");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const cardObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = [...entry.target.parentElement.children];

            const index = cards.indexOf(entry.target);

            entry.target.style.transitionDelay = `${index * 100}ms`;

            entry.target.classList.add("revealed");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
      },
    );

    projectCards.forEach((card) => {
      cardObserver.observe(card);
    });
  }

  // =====================================
  // 8. CURRENT YEAR IN FOOTER
  // =====================================

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // =====================================
  // 9. COMBINED SCROLL HANDLER
  // =====================================

  let ticking = false;

  function handleScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateNavbar();
        updateScrollProgress();
        updateBackToTop();
        updateActiveLink();

        ticking = false;
      });

      ticking = true;
    }
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  // Initial state

  handleScroll();
});
