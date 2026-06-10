/* ================================================================
   LINUS ELECTRICALS - PREMIUM WEBSITE SCRIPTS
   Design: Premium Modern 2026
   Engine: Vanilla JS SPA Router, Custom Animations, & Utilities
   ================================================================ */

(function () {
  "use strict";

  // ==================== CORE APPLICATION NAMESPACE ====================
  const LinusApp = {
    init: function () {
      this.cacheDOM();
      this.initPreloader();
      this.initRouter();
      this.initHeader();
      this.initMobileNav();
      this.initCustomCursor();
      this.initScrollAnimations();
      this.initCounters();
      this.initWhatsAppWidget();
      this.initBackToTop();
      this.initContactForm();
      this.initParticleEngine();
      this.initParallax();
      this.initTiltCards();
      this.initMagneticButtons();
      this.initTextSplitAnimations();
      this.initToastSystem();
      this.initSmoothScroll();
      this.initLazyLoading();
      this.initAccessibilityEnhancements();
      this.initDynamicTyping();
    },

    cacheDOM: function () {
      this.body = document.body;
      this.html = document.documentElement;
      this.preloader = document.getElementById("preloader");
      this.header = document.getElementById("header");
      this.mainNav = document.getElementById("mainNav");
      this.navToggle = document.getElementById("navToggle");
      this.mobileOverlay = document.getElementById("mobileOverlay");
      this.pages = document.querySelectorAll(".page");
      this.navLinks = document.querySelectorAll("[data-nav]");
      this.cursorDot = document.getElementById("cursorDot");
      this.cursorRing = document.getElementById("cursorRing");
      this.backToTopBtn = document.getElementById("backToTop");
      this.contactForm = document.getElementById("contactForm");
      this.particleCanvas = document.getElementById("heroParticles");
    },
  };

  // ==================== PRELOADER ====================
  LinusApp.initPreloader = function () {
    if (!this.preloader) return;

    const barFill = this.preloader.querySelector(".preloader-bar-fill");
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress > 100) progress = 100;
      if (barFill) barFill.style.width = progress + "%";

      if (progress === 100) {
        clearInterval(interval);
      }
    }, 200);

    window.addEventListener("load", () => {
      clearInterval(interval);
      if (barFill) barFill.style.width = "100%";

      setTimeout(() => {
        this.preloader.classList.add("loaded");
        this.body.classList.remove("no-scroll");
        LinusApp.AnimationEngine.triggerInitAnimations();
      }, 800);
    });
  };

  // ==================== SPA ROUTER ====================
  LinusApp.initRouter = function () {
    const self = this;

    function navigateTo(hash) {
      const targetId = hash.replace("#", "");
      const targetPage = document.getElementById(`page-${targetId}`);

      if (targetPage) {
        // Page transition effect
        self.pages.forEach((p) => {
          p.classList.remove("active");
          p.style.opacity = "0";
          p.style.transform = "translateY(20px)";
        });

        setTimeout(() => {
          targetPage.classList.add("active");
          setTimeout(() => {
            targetPage.style.opacity = "1";
            targetPage.style.transform = "translateY(0)";
          }, 50);
        }, 150);

        // Update active nav link
        self.navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${targetId}`) {
            link.classList.add("active");
          }
        });

        self.closeMobileNav();

        // Reset scroll position
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Re-init components for new page
        setTimeout(() => {
          LinusApp.AnimationEngine.triggerInitAnimations();
          LinusApp.initLazyLoading();
        }, 200);
      }
    }

    function handleRoute() {
      const hash = window.location.hash || "#home";
      navigateTo(hash);
    }

    window.addEventListener("hashchange", handleRoute);
    handleRoute();

    // Global click handler for navigation links
    document.addEventListener("click", function (e) {
      const navLink = e.target.closest("[data-nav]");
      if (navLink) {
        const href = navLink.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          if (window.location.hash !== href) {
            window.location.hash = href;
          } else {
            // If same hash, force scroll to top
            window.scrollTo({ top: 0, behavior: "smooth" });
            self.closeMobileNav();
          }
        }
      }
    });
  };

  // ==================== HEADER LOGIC ====================
  LinusApp.initHeader = function () {
    if (!this.header) return;

    let lastScrollTop = 0;
    const delta = 5;
    const navbarHeight = this.header.offsetHeight;

    window.addEventListener(
      "scroll",
      () => {
        const st = window.pageYOffset;

        // Scroll class for background
        if (st > 50) {
          this.header.classList.add("scrolled");
        } else {
          this.header.classList.remove("scrolled");
        }

        // Hide/Show on scroll direction
        if (Math.abs(lastScrollTop - st) <= delta) return;

        if (st > lastScrollTop && st > navbarHeight) {
          // Scroll Down
          this.header.style.transform = "translateY(-100%)";
        } else {
          // Scroll Up
          if (st + window.innerHeight < document.body.scrollHeight) {
            this.header.style.transform = "translateY(0)";
          }
        }

        lastScrollTop = st;
      },
      { passive: true },
    );
  };

  // ==================== MOBILE NAVIGATION ====================
  LinusApp.initMobileNav = function () {
    if (!this.navToggle) return;

    // FIX: Move nav and overlay to body to escape header's backdrop-filter stacking context
    if (window.innerWidth <= 768) {
      document.body.appendChild(this.mainNav);
      if (this.mobileOverlay) document.body.appendChild(this.mobileOverlay);
    }

    // Re-append on resize if crossing the breakpoint
    window.addEventListener("resize", () => {
      if (window.innerWidth <= 768) {
        if (this.mainNav.parentElement !== document.body)
          document.body.appendChild(this.mainNav);
        if (
          this.mobileOverlay &&
          this.mobileOverlay.parentElement !== document.body
        )
          document.body.appendChild(this.mobileOverlay);
      }
    });

    this.navToggle.addEventListener("click", () => {
      if (this.mainNav.classList.contains("active")) {
        this.closeMobileNav();
      } else {
        this.openMobileNav();
      }
    });

    if (this.mobileOverlay) {
      this.mobileOverlay.addEventListener("click", () => this.closeMobileNav());
    }

    // Dropdown toggles for mobile
    const dropdownToggles = document.querySelectorAll(
      ".has-dropdown > .nav-link",
    );
    dropdownToggles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const parent = toggle.parentElement;
          parent.classList.toggle("open");

          // Close other open dropdowns
          document
            .querySelectorAll(".has-dropdown.open")
            .forEach((openParent) => {
              if (openParent !== parent) openParent.classList.remove("open");
            });
        }
      });
    });
  };

  LinusApp.openMobileNav = function () {
    this.mainNav.classList.add("active");
    this.navToggle.classList.add("active");
    if (this.mobileOverlay) this.mobileOverlay.classList.add("active");
    this.body.classList.add("no-scroll");
  };

  LinusApp.closeMobileNav = function () {
    this.mainNav.classList.remove("active");
    this.navToggle.classList.remove("active");
    if (this.mobileOverlay) this.mobileOverlay.classList.remove("active");
    this.body.classList.remove("no-scroll");
    document
      .querySelectorAll(".has-dropdown.open")
      .forEach((p) => p.classList.remove("open"));
  };

  // ==================== CUSTOM CURSOR ====================
  LinusApp.initCustomCursor = function () {
    if (!this.cursorDot || !this.cursorRing) return;
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      this.cursorDot.style.display = "none";
      this.cursorRing.style.display = "none";
      return;
    }

    let mouseX = 0,
      mouseY = 0;
    let ringX = 0,
      ringY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      this.cursorDot.style.left = mouseX + "px";
      this.cursorDot.style.top = mouseY + "px";
    });

    // Smooth ring follow
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      this.cursorRing.style.left = ringX + "px";
      this.cursorRing.style.top = ringY + "px";
      requestAnimationFrame(animateRing);
    };
    animateRing();

    // Hover interactions
    const interactiveElements =
      "a, button, input, select, textarea, .service-card, .blog-card, .team-card, .highlight-card";
    document.querySelectorAll(interactiveElements).forEach((el) => {
      el.addEventListener("mouseenter", () => {
        this.cursorDot.style.transform = "translate(-50%, -50%) scale(2)";
        this.cursorRing.style.transform = "translate(-50%, -50%) scale(1.5)";
        this.cursorRing.style.borderColor = "rgba(232, 119, 34, 0.5)";
      });
      el.addEventListener("mouseleave", () => {
        this.cursorDot.style.transform = "translate(-50%, -50%) scale(1)";
        this.cursorRing.style.transform = "translate(-50%, -50%) scale(1)";
        this.cursorRing.style.borderColor = "rgba(91, 155, 213, 0.5)";
      });
    });
  };

  // ==================== SCROLL ANIMATIONS ENGINE ====================
  LinusApp.AnimationEngine = {
    triggerInitAnimations: function () {
      const elements = document.querySelectorAll(".animate-on-scroll");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
              // Stagger effect
              setTimeout(() => {
                entry.target.classList.add("is-visible");
              }, index * 100);
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -50px 0px",
        },
      );

      elements.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          observer.observe(el);
        }
      });
    },
  };

  LinusApp.initScrollAnimations = function () {
    LinusApp.AnimationEngine.triggerInitAnimations();
  };

  // ==================== COUNTER ANIMATION ====================
  LinusApp.initCounters = function () {
    const counters = document.querySelectorAll(".counter");
    if (counters.length === 0) return;

    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute("data-target"));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current < target) {
          el.innerText = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          el.innerText = target;
        }
      };
      updateCounter();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach((c) => observer.observe(c));
  };

  // ==================== WHATSAPP WIDGET ====================
  LinusApp.initWhatsAppWidget = function () {
    const tooltip = document.getElementById("whatsappTooltip");
    const closeBtn = document.getElementById("whatsappTooltipClose");

    if (tooltip && closeBtn) {
      setTimeout(() => {
        tooltip.style.display = "flex";
        tooltip.style.opacity = "1";
      }, 4000);

      closeBtn.addEventListener("click", () => {
        tooltip.style.opacity = "0";
        setTimeout(() => {
          tooltip.style.display = "none";
        }, 300);
      });
    }
  };

  // ==================== BACK TO TOP ====================
  LinusApp.initBackToTop = function () {
    if (!this.backToTopBtn) return;

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 600) {
          this.backToTopBtn.classList.add("visible");
        } else {
          this.backToTopBtn.classList.remove("visible");
        }
      },
      { passive: true },
    );

    this.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  // ==================== PREMIUM CONTACT FORM ====================
  LinusApp.initContactForm = function () {
    if (!this.contactForm) return;

    const form = this.contactForm;
    const fields = {
      name: document.getElementById("cf-name"),
      email: document.getElementById("cf-email"),
      phone: document.getElementById("cf-phone"),
      company: document.getElementById("cf-company"),
      service: document.getElementById("cf-service"),
      budget: document.getElementById("cf-budget"),
      message: document.getElementById("cf-message"),
      consent: document.getElementById("cf-consent"),
    };

    const errors = {
      name: document.getElementById("err-name"),
      email: document.getElementById("err-email"),
      phone: document.getElementById("err-phone"),
      service: document.getElementById("err-service"),
      message: document.getElementById("err-message"),
      consent: document.getElementById("err-consent"),
    };

    // Real-time validation
    const validateField = (field, errorEl, rules) => {
      let isValid = true;
      const val = field.value.trim();

      if (rules.required && !val) {
        errorEl.innerText = "This field is required";
        field.style.borderColor = "#ef4444";
        isValid = false;
      } else if (rules.email && val && !/^\S+@\S+\.\S+$/.test(val)) {
        errorEl.innerText = "Please enter a valid email";
        field.style.borderColor = "#ef4444";
        isValid = false;
      } else if (rules.phone && val && !/^\+?[\d\s-]{10,}$/.test(val)) {
        errorEl.innerText = "Please enter a valid phone number";
        field.style.borderColor = "#ef4444";
        isValid = false;
      } else if (rules.checkbox && !field.checked) {
        errorEl.innerText = "You must agree to continue";
        isValid = false;
      } else {
        errorEl.innerText = "";
        field.style.borderColor = "";
      }

      return isValid;
    };

    // Attach blur events
    if (fields.name)
      fields.name.addEventListener("blur", () =>
        validateField(fields.name, errors.name, { required: true }),
      );
    if (fields.email)
      fields.email.addEventListener("blur", () =>
        validateField(fields.email, errors.email, {
          required: true,
          email: true,
        }),
      );
    if (fields.phone)
      fields.phone.addEventListener("blur", () =>
        validateField(fields.phone, errors.phone, {
          required: true,
          phone: true,
        }),
      );
    if (fields.service)
      fields.service.addEventListener("change", () =>
        validateField(fields.service, errors.service, { required: true }),
      );
    if (fields.message)
      fields.message.addEventListener("blur", () =>
        validateField(fields.message, errors.message, { required: true }),
      );

    // Submit Handler
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let isFormValid = true;

      if (!validateField(fields.name, errors.name, { required: true }))
        isFormValid = false;
      if (
        !validateField(fields.email, errors.email, {
          required: true,
          email: true,
        })
      )
        isFormValid = false;
      if (
        !validateField(fields.phone, errors.phone, {
          required: true,
          phone: true,
        })
      )
        isFormValid = false;
      if (!validateField(fields.service, errors.service, { required: true }))
        isFormValid = false;
      if (!validateField(fields.message, errors.message, { required: true }))
        isFormValid = false;
      if (!validateField(fields.consent, errors.consent, { checkbox: true }))
        isFormValid = false;

      if (!isFormValid) {
        LinusApp.ToastSystem.show(
          "Please fill in all required fields correctly.",
          "error",
        );
        return;
      }

      // Gather Data
      const data = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        company: fields.company.value.trim() || "Not Provided",
        service: fields.service.value,
        budget: fields.budget.value || "Not Specified",
        projectType:
          document.querySelector('input[name="projectType"]:checked')?.value ||
          "Not Specified",
        message: fields.message.value.trim(),
      };

      // Construct WhatsApp Message String
      const waMessage = encodeURIComponent(
        `🔴 *New Inquiry from Website*\n\n` +
          `👤 *Name:* ${data.name}\n` +
          `📧 *Email:* ${data.email}\n` +
          `📞 *Phone:* ${data.phone}\n` +
          `🏢 *Company:* ${data.company}\n` +
          `⚙️ *Service:* ${data.service}\n` +
          `💰 *Budget:* ${data.budget}\n` +
          `📋 *Project Type:* ${data.projectType}\n\n` +
          `💬 *Message:*\n${data.message}`,
      );

      const waUrl = `https://wa.me/919477239023?text=${waMessage}`;

      // Open WhatsApp
      window.open(waUrl, "_blank");

      // Show Success Toast and Reset
      LinusApp.ToastSystem.show(
        "Your message is prepared! Please send it via WhatsApp to complete the inquiry.",
        "success",
      );
      form.reset();

      // Clear validation styles
      Object.values(fields).forEach((f) => {
        if (f) f.style.borderColor = "";
      });
    });
  };

  // ==================== TOAST NOTIFICATION SYSTEM ====================
  LinusApp.ToastSystem = {
    container: null,
    init: function () {
      if (!this.container) {
        this.container = document.createElement("div");
        this.container.className = "toast-container";
        this.container.style.cssText =
          "position:fixed;top:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:12px;";
        document.body.appendChild(this.container);
      }
    },
    show: function (message, type = "info") {
      this.init();
      const toast = document.createElement("div");
      const bgColor =
        type === "success"
          ? "#10b981"
          : type === "error"
            ? "#ef4444"
            : "#1B3A5C";
      const icon = type === "success" ? "✓" : type === "error" ? "✗" : "ℹ";

      toast.style.cssText = `
                background: ${bgColor};
                color: #fff;
                padding: 16px 24px;
                border-radius: 12px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                font-family: var(--font-primary);
                font-size: 14px;
                display: flex;
                align-items: center;
                gap: 12px;
                transform: translateX(120%);
                transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                max-width: 400px;
            `;
      toast.innerHTML = `<span style="font-weight:bold;font-size:18px;">${icon}</span> <span>${message}</span>`;

      this.container.appendChild(toast);

      // Animate in
      setTimeout(() => {
        toast.style.transform = "translateX(0)";
      }, 50);

      // Animate out and remove
      setTimeout(() => {
        toast.style.transform = "translateX(120%)";
        setTimeout(() => toast.remove(), 400);
      }, 5000);
    },
  };

  // ==================== PARTICLE ENGINE ====================
  LinusApp.initParticleEngine = function () {
    const canvas = this.particleCanvas;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationId;

    function resizeCanvas() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.4 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width + 10) this.x = -10;
        if (this.x < -10) this.x = canvas.width + 10;
        if (this.y > canvas.height + 10) this.y = -10;
        if (this.y < -10) this.y = canvas.height + 10;
      }

      draw() {
        ctx.fillStyle = `rgba(91, 155, 213, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const area = canvas.width * canvas.height;
      const numParticles = Math.min(Math.floor(area / 10000), 100);
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }
    }

    function connectParticles() {
      let maxDist = 120;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const opacity = 0.15 - (dist / maxDist) * 0.15;
            ctx.strokeStyle = `rgba(91, 155, 213, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      connectParticles();
      animationId = requestAnimationFrame(animate);
    }

    window.addEventListener("resize", () => {
      resizeCanvas();
      initParticles();
    });

    resizeCanvas();
    initParticles();
    animate();
  };

  // ==================== PARALLAX EFFECTS ====================
  LinusApp.initParallax = function () {
    const parallaxElements = document.querySelectorAll(".hero-floating-card");

    if (parallaxElements.length === 0) return;

    document.addEventListener("mousemove", (e) => {
      const mouseX = e.clientX / window.innerWidth - 0.5;
      const mouseY = e.clientY / window.innerHeight - 0.5;

      parallaxElements.forEach((el) => {
        const speed = el.classList.contains("card-1") ? 20 : 30;
        const x = mouseX * speed;
        const y = mouseY * speed;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
    });
  };

  // ==================== TILT EFFECT ON CARDS ====================
  LinusApp.initTiltCards = function () {
    const cards = document.querySelectorAll(
      ".service-card, .highlight-card, .svc-detail-card",
    );

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform =
          "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
      });
    });
  };

  // ==================== MAGNETIC BUTTONS ====================
  LinusApp.initMagneticButtons = function () {
    const buttons = document.querySelectorAll(".btn-accent, .btn-primary");

    buttons.forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });
  };

  // ==================== TEXT SPLIT ANIMATIONS ====================
  LinusApp.initTextSplitAnimations = function () {
    const titles = document.querySelectorAll(".hero-title");

    titles.forEach((title) => {
      const text = title.innerHTML;
      // Simple wrap in span for animation stagger if needed
      // Not splitting by character to preserve HTML tags like <span class="text-gradient">
    });
  };

  // ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
  LinusApp.initSmoothScroll = function () {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;

        const targetEl = document.querySelector(targetId);
        if (targetEl && targetEl.classList.contains("page")) {
          // Handled by SPA router
          return;
        }
      });
    });
  };

  // ==================== LAZY LOADING IMAGES ====================
  LinusApp.initLazyLoading = function () {
    const lazyImages = document.querySelectorAll("img[data-src]");
    if (lazyImages.length === 0) return;

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          img.classList.add("loaded");
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach((img) => imageObserver.observe(img));
  };

  // ==================== ACCESSIBILITY ENHANCEMENTS ====================
  LinusApp.initAccessibilityEnhancements = function () {
    // Focus visible for keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        this.body.classList.add("keyboard-nav");
      }
    });

    document.addEventListener("mousedown", () => {
      this.body.classList.remove("keyboard-nav");
    });

    // Skip to content link logic
    const skipLink = document.querySelector(".skip-link");
    if (skipLink) {
      skipLink.addEventListener("click", (e) => {
        e.preventDefault();
        const mainContent = document.getElementById("app");
        if (mainContent) mainContent.setAttribute("tabindex", "-1").focus();
      });
    }
  };

  // ==================== DYNAMIC TYPING EFFECT ====================
  LinusApp.initDynamicTyping = function () {
    const typingElements = document.querySelectorAll(".typing-effect");

    typingElements.forEach((el) => {
      const text = el.getAttribute("data-text");
      if (!text) return;

      el.textContent = "";
      let i = 0;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const typeInterval = setInterval(() => {
              el.textContent += text.charAt(i);
              i++;
              if (i > text.length) clearInterval(typeInterval);
            }, 50);
            observer.unobserve(el);
          }
        });
      });

      observer.observe(el);
    });
  };

  // ==================== INITIALIZE APP ====================
  document.addEventListener("DOMContentLoaded", function () {
    LinusApp.init();
  });
})();
