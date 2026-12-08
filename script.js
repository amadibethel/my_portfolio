(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-menu a"));

  function syncHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 10);
  }

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  function setMenuOpen(isOpen, { restoreFocus = false } = {}) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", isOpen);
    if (!isOpen && restoreFocus) {
      navToggle.focus();
    }
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = !navMenu?.classList.contains("open");
    setMenuOpen(isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Logo (header + footer) -> back to home: smooth scroll to top and clear any #hash
  document.querySelectorAll("[data-home-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      setMenuOpen(false);
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu?.classList.contains("open")) {
      setMenuOpen(false, { restoreFocus: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (!navMenu?.classList.contains("open")) return;
    const target = event.target;
    if (target instanceof Node && !navMenu.contains(target) && !navToggle?.contains(target)) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && navMenu?.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  // CSP-safe profile image fallback (replaces inline onerror handlers)
  document.querySelectorAll("img[data-profile-img]").forEach((img) => {
    const showFallback = () => {
      const picture = img.closest("picture");
      const fallback = (picture ?? img).nextElementSibling;
      if (picture) {
        picture.style.display = "none";
      } else {
        img.style.display = "none";
      }
      if (fallback && fallback.classList.contains("profile-fallback")) {
        fallback.style.display = "grid";
      }
    };

    img.addEventListener("error", showFallback);
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });

  // Active section indicator in primary nav
  const sectionLinks = navLinks.filter((link) => link.getAttribute("href")?.startsWith("#"));
  const sections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          sectionLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === id;
            link.classList.toggle("active", isActive);
            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Interactive 3D tilt + holographic cursor spotlight (desktop pointer devices only)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!prefersReducedMotion && finePointer) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * 11;
        const rotateX = (0.5 - py) * 11;

        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      const visual = card.querySelector(".project-visual");
      if (!visual) return;

      card.addEventListener("pointermove", (event) => {
        const rect = visual.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width) * 100;
        const py = ((event.clientY - rect.top) / rect.height) * 100;
        visual.style.setProperty("--mx", `${px.toFixed(1)}%`);
        visual.style.setProperty("--my", `${py.toFixed(1)}%`);
      });
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
