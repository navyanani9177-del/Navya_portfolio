document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================
     MOBILE NAVIGATION MENU
     ========================================== */
  const navToggle = document.querySelector(".nav-toggle");
  const navPanel = document.getElementById("site-nav");
  const navOverlay = document.querySelector(".nav-overlay");
  const navLinks = document.querySelectorAll(".glass-nav a");

  if (navToggle && navPanel && navOverlay) {
    const closeNav = () => {
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    const openNav = () => {
      document.body.classList.add("nav-open");
      navToggle.setAttribute("aria-expanded", "true");
    };

    navToggle.addEventListener("click", () => {
      if (document.body.classList.contains("nav-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    navOverlay.addEventListener("click", closeNav);
    navLinks.forEach(link => link.addEventListener("click", closeNav));

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) {
        closeNav();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeNav();
      }
    });
  }

  /* ==========================================
     SCROLL ACTIVE NAVIGATION HIGHLIGHTING
     ========================================== */
  const sections = document.querySelectorAll("section[id]");
  
  const highlightSection = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.glass-nav a[href*=${sectionId}]`)?.classList.add("active");
      } else {
        document.querySelector(`.glass-nav a[href*=${sectionId}]`)?.classList.remove("active");
      }
    });
  };

  window.addEventListener("scroll", highlightSection);

  /* ==========================================
     INTERACTIVE MOUSE-TRACKING GLOW
     ========================================== */
  const glowOrb = document.getElementById("glow-orb");
  
  if (glowOrb && !prefersReducedMotion) {
    let mouseX = 0;
    let mouseY = 0;
    let orbX = 0;
    let orbY = 0;
    
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Smooth interpolation (lerp) for floaty tracking effect
    const animateOrb = () => {
      const ease = 0.08;
      orbX += (mouseX - orbX) * ease;
      orbY += (mouseY - orbY) * ease;
      
      glowOrb.style.left = `${orbX}px`;
      glowOrb.style.top = `${orbY}px`;
      
      requestAnimationFrame(animateOrb);
    };
    
    animateOrb();
  }

  /* ==========================================
     ROLES TYPING ANIMATION
     ========================================== */
  const roles = [
    "Full Stack Developer",
    "Frontend Developer",
    "SQL Developer",
    "Java FullStack Developer"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingTextElement = document.querySelector(".typing-text");

  if (typingTextElement) {
    if (prefersReducedMotion) {
      typingTextElement.textContent = roles[0];
    } else {
      const type = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
          typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
          charIndex--;
        } else {
          typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
          charIndex++;
        }

        // Determine typing speed
        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentRole.length) {
          typeSpeed = 2000; // Pause at full word
          isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          typeSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
      };
      
      setTimeout(type, 1000);
    }
  }

  /* ==========================================
     SKILLS TAB SWITCHER / CATEGORY FILTER
     ========================================== */
  const skillTabBtns = document.querySelectorAll("[data-skill-tab]");
  const skillCards = document.querySelectorAll(".skill-card");

  skillTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-tab");
      
      skillTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        
        if (filter === "all" || cardCategory === filter) {
          card.classList.remove("fade-out");
        } else {
          card.classList.add("fade-out");
        }
      });
    });
  });

  /* ==========================================
     CERTIFICATIONS LIGHTBOX MODAL
     ========================================== */
  const certCards = document.querySelectorAll(".cert-card");
  const lightboxModal = document.getElementById("cert-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCloseBtn = document.querySelector(".lightbox-close");

  if (certCards.length > 0 && lightboxModal && lightboxImg && lightboxCaption) {
    const openLightbox = (card) => {
      const imgSrc = card.getAttribute("data-cert-img");
      const captionText = card.querySelector("h4").textContent;
      const orgText = card.querySelector(".cert-org").textContent;

      lightboxImg.src = imgSrc;
      lightboxCaption.textContent = `${captionText} — ${orgText}`;
      
      lightboxModal.style.display = "flex";
      lightboxModal.setAttribute("aria-hidden", "false");
      
      // Let display settle before triggering fade-in
      setTimeout(() => {
        lightboxModal.classList.add("active");
      }, 10);
      document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
    };

    const closeLightbox = () => {
      lightboxModal.classList.remove("active");
      document.body.style.overflow = "auto";
      lightboxModal.setAttribute("aria-hidden", "true");
      
      setTimeout(() => {
        lightboxModal.style.display = "none";
        lightboxImg.src = "";
        lightboxCaption.textContent = "";
      }, 400); // Align with CSS transition
    };

    certCards.forEach(card => {
      card.addEventListener("click", () => openLightbox(card));
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", closeLightbox);
    }

    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxModal.classList.contains("active")) {
        closeLightbox();
      }
    });
  }

  /* ==========================================
     CONTACT FORM VALIDATION & INTERACTION
     ========================================== */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    // Helper to validate Email formatting
    const validateEmail = (email) => {
      return String(email)
        .toLowerCase()
        .match(
          /^(([^<>()[\]\.,;:\s@"]+(\.[^<>()[\]\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
    };

    // Single input validation runner
    const validateInput = (input) => {
      const parent = input.parentElement;
      let isValid = true;

      if (input.required && !input.value.trim()) {
        isValid = false;
      } else if (input.type === "email" && !validateEmail(input.value.trim())) {
        isValid = false;
      }

      if (!isValid) {
        parent.classList.add("invalid");
      } else {
        parent.classList.remove("invalid");
      }

      return isValid;
    };

    // Real-time blur listener
    const inputs = contactForm.querySelectorAll("input, textarea");
    inputs.forEach(input => {
      input.addEventListener("blur", () => validateInput(input));
      input.addEventListener("input", () => {
        // Clear errors as soon as the user starts writing
        if (input.value.trim()) {
          input.parentElement.classList.remove("invalid");
        }
      });
    });

    // Form submit orchestrator
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      inputs.forEach(input => {
        if (!validateInput(input)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        formStatus.textContent = "Please fill out all fields correctly.";
        formStatus.className = "form-status-msg error";
        return;
      }

      // Start submission animation
      const submitBtn = contactForm.querySelector(".btn-submit");
      const submitBtnText = submitBtn.querySelector("span");
      const submitBtnIcon = submitBtn.querySelector("i");
      
      submitBtn.disabled = true;
      submitBtnText.textContent = "Sending message...";
      submitBtnIcon.className = "fa-solid fa-circle-notch fa-spin";
      formStatus.textContent = "";

      // Simulated network API request
      setTimeout(() => {
        formStatus.textContent = "Thank you! Your message was sent successfully. Navya will reply shortly.";
        formStatus.className = "form-status-msg success";
        
        // Reset fields
        contactForm.reset();
        
        // Reset submit button state
        submitBtn.disabled = false;
        submitBtnText.textContent = "Send Message";
        submitBtnIcon.className = "fa-solid fa-paper-plane";
      }, 1500);
    });
  }

  /* ==========================================
     FLOATING BACK-TO-TOP BUTTON
     ========================================== */
  const backToTopBtn = document.getElementById("back-to-top");
  
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 500) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  /* ==========================================
     INTERSECTION OBSERVER SCROLL REVEALS
     ========================================== */
  const hiddenBlocks = document.querySelectorAll(".hidden");

  if (prefersReducedMotion) {
    hiddenBlocks.forEach(el => el.classList.add("show"));
  } else {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            // Stop observing once shown to save resources
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );

    hiddenBlocks.forEach(el => observer.observe(el));
  }
});