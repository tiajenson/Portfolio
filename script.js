// ==========================================================================
// Tia Jenson — Portfolio Interactions
// ==========================================================================

(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const cursorGlow = document.getElementById("cursorGlow");

  // 1. Dark / Light Mode Toggle
  const savedTheme = localStorage.getItem("tia-portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    html.setAttribute("data-theme", savedTheme);
  }

  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("tia-portfolio-theme", next);
  });

  // 2. Mobile Navigation Toggle
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Active Nav Link on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNav = () => {
    const scrollY = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (matchingLink) {
        if (scrollY >= top && scrollY < top + height) {
          navItems.forEach((item) => item.classList.remove("active"));
          matchingLink.classList.add("active");
        }
      }
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });

  // 4. Scroll Reveal Animations
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  // 5. Interactive Skill Cards
  const skillCards = document.querySelectorAll(".skill-card");
  skillCards.forEach((card) => {
    card.addEventListener("click", () => {
      const wasActive = card.classList.contains("active");
      skillCards.forEach((c) => c.classList.remove("active"));
      if (!wasActive) {
        card.classList.add("active");
      }
    });
  });

  // 6. Subtle Cursor Glow (Desktop)
  if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener("mousemove", (e) => {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
    document.addEventListener("mouseleave", () => {
      cursorGlow.style.opacity = "0";
    });
  }
})();

