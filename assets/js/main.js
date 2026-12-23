/**
 * BIDHAN ENTERPRISE — Core Frontend Interactivity
 * Lightweight, zero-dependency JavaScript for:
 *  - Central config hydration (phone, WhatsApp, logos, hours, address, map)
 *  - Accessible mobile navigation and sticky header state
 *  - Subtle scroll reveal animations
 *  - Filterable project/reference gallery and keyboard-accessible lightbox
 *  - Validated contact enquiry form with honest backend-status handling
 */
(function () {
  "use strict";

  const config = window.BIDHAN_CONFIG || {};
  document.documentElement.classList.add("js-ready");

  function buildWhatsAppUrl(customMessage) {
    const number = (config.contact && config.contact.whatsappNumber) || "";
    const msg =
      customMessage ||
      (config.contact && config.contact.whatsappDefaultMessage) ||
      "Hello BIDHAN ENTERPRISE, I would like to enquire about your services.";
    return `https://wa.me/${encodeURIComponent(number)}?text=${encodeURIComponent(msg)}`;
  }

  function hydrateSiteConfig() {
    if (!config.contact) return;

    // Logos
    document.querySelectorAll("[data-logo-variant]").forEach((img) => {
      const variant = img.getAttribute("data-logo-variant");
      if (variant === "light" && config.logo && config.logo.light) {
        img.src = config.logo.light;
      } else if (config.logo && config.logo.primary) {
        img.src = config.logo.primary;
      }
      if (config.logo && config.logo.alt) {
        img.alt = config.logo.alt;
      }
    });

    // Phone links & text
    document.querySelectorAll("[data-phone-link]").forEach((el) => {
      el.setAttribute("href", `tel:${config.contact.phoneHref}`);
    });
    document.querySelectorAll("[data-phone-text]").forEach((el) => {
      el.textContent = config.contact.phoneDisplay;
    });

    // WhatsApp links & text
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      const customMsg = el.getAttribute("data-whatsapp-message");
      el.setAttribute("href", buildWhatsAppUrl(customMsg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
    document.querySelectorAll("[data-whatsapp-text]").forEach((el) => {
      el.textContent = config.contact.whatsappDisplay;
    });

    // Email links & text
    document.querySelectorAll("[data-email-link]").forEach((el) => {
      el.setAttribute("href", `mailto:${config.contact.email}`);
    });
    document.querySelectorAll("[data-email-text]").forEach((el) => {
      el.textContent = config.contact.email;
    });

    // Address
    document.querySelectorAll("[data-address-line1]").forEach((el) => {
      el.textContent = config.contact.addressLine1;
    });
    document.querySelectorAll("[data-address-line2]").forEach((el) => {
      el.textContent = config.contact.addressLine2;
    });

    // Business hours
    const hoursContainer = document.querySelector("[data-business-hours]");
    if (hoursContainer && Array.isArray(config.contact.businessHours)) {
      hoursContainer.innerHTML = "";
      config.contact.businessHours.forEach((row) => {
        const line = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${row.days}: `;
        line.appendChild(strong);
        line.appendChild(document.createTextNode(row.hours));
        hoursContainer.appendChild(line);
      });
    }

    // Placeholder banners visibility
    if (!config.contact.isPlaceholder) {
      document.querySelectorAll("[data-placeholder-only]").forEach((el) => {
        el.hidden = true;
      });
    }

    // Google Maps container
    const mapContainer = document.querySelector("[data-google-map]");
    if (mapContainer && config.contact.googleMapsEmbedUrl) {
      const iframe = document.createElement("iframe");
      iframe.src = config.contact.googleMapsEmbedUrl;
      iframe.title = `${config.companyName} Location Map`;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.setAttribute("allowfullscreen", "");
      mapContainer.innerHTML = "";
      mapContainer.appendChild(iframe);
    }

    // Social links
    if (config.social) {
      document.querySelectorAll("[data-social]").forEach((link) => {
        const key = link.getAttribute("data-social");
        const url = config.social[key];
        if (url) {
          link.setAttribute("href", url);
          link.setAttribute("target", "_blank");
          link.setAttribute("rel", "noopener noreferrer");
        } else {
          link.setAttribute("href", "contact.html");
          link.setAttribute("title", `${key.charAt(0).toUpperCase() + key.slice(1)} profile (configure in site-config.js)`);
        }
      });
    }

    // Current year in copyright
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function initHeaderAndNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector("[data-nav-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    if (toggle && mobileNav) {
      const closeNav = () => {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
      };

      toggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation menu" : "Open navigation menu"
        );
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNav);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
          closeNav();
          toggle.focus();
        }
      });
    }
  }

  function initRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initGallery() {
    const galleryRoot = document.querySelector("[data-gallery-root]");
    if (!galleryRoot || !Array.isArray(window.BIDHAN_PROJECTS)) return;

    const mode = galleryRoot.getAttribute("data-gallery-mode") || "full";
    const filterContainer = galleryRoot.querySelector("[data-gallery-filters]");
    const gridContainer = galleryRoot.querySelector("[data-gallery-grid]");
    const countEl = galleryRoot.querySelector("[data-gallery-count]");

    const allItems =
      mode === "home"
        ? window.BIDHAN_PROJECTS.filter((item) => item.featuredOnHome)
        : window.BIDHAN_PROJECTS;

    let activeCategory = "all";
    let visibleItems = [...allItems];
    let currentLightboxIndex = 0;
    let lastFocusedTrigger = null;

    // Build Lightbox modal once
    let lightbox = document.getElementById("project-lightbox");
    if (!lightbox) {
      lightbox = document.createElement("div");
      lightbox.id = "project-lightbox";
      lightbox.className = "lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.setAttribute("aria-labelledby", "lightbox-title");
      lightbox.innerHTML = `
        <div class="lightbox__dialog">
          <div class="lightbox__stage">
            <button type="button" class="lightbox__close" data-lightbox-close aria-label="Close image preview">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <button type="button" class="lightbox__nav lightbox__nav--prev" data-lightbox-prev aria-label="Previous photograph">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <img id="lightbox-img" alt="" />
            <button type="button" class="lightbox__nav lightbox__nav--next" data-lightbox-next aria-label="Next photograph">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
          <div class="lightbox__meta">
            <div class="lightbox__caption">
              <h3 id="lightbox-title"></h3>
              <p id="lightbox-desc"></p>
            </div>
            <span class="lightbox__source-note" id="lightbox-source"></span>
          </div>
        </div>
      `;
      document.body.appendChild(lightbox);
    }

    const lbImg = lightbox.querySelector("#lightbox-img");
    const lbTitle = lightbox.querySelector("#lightbox-title");
    const lbDesc = lightbox.querySelector("#lightbox-desc");
    const lbSource = lightbox.querySelector("#lightbox-source");
    const lbClose = lightbox.querySelector("[data-lightbox-close]");
    const lbPrev = lightbox.querySelector("[data-lightbox-prev]");
    const lbNext = lightbox.querySelector("[data-lightbox-next]");

    function renderLightbox() {
      const item = visibleItems[currentLightboxIndex];
      if (!item) return;
      lbImg.src = item.image;
      lbImg.alt = item.alt;
      lbTitle.textContent = item.title;
      lbDesc.textContent = item.description;
      lbSource.textContent = item.isIllustrativeReference
        ? `Illustrative Reference — ${item.categoryLabel}`
        : `${item.sourceLabel || "Completed Project"} — ${item.categoryLabel}`;

      const showNav = visibleItems.length > 1;
      lbPrev.hidden = !showNav;
      lbNext.hidden = !showNav;
    }

    function openLightbox(index, triggerEl) {
      currentLightboxIndex = index;
      lastFocusedTrigger = triggerEl || null;
      renderLightbox();
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    }

    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex - 1 + visibleItems.length) % visibleItems.length;
      renderLightbox();
    });
    lbNext.addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % visibleItems.length;
      renderLightbox();
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lbPrev.click();
      if (e.key === "ArrowRight") lbNext.click();
    });

    function renderCards() {
      visibleItems =
        activeCategory === "all"
          ? [...allItems]
          : allItems.filter((item) => item.category === activeCategory);

      gridContainer.innerHTML = "";
      if (countEl) {
        countEl.textContent = `Showing ${visibleItems.length} ${
          visibleItems.length === 1 ? "photograph" : "photographs"
        }`;
      }

      visibleItems.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "gallery-card";

        const badgeText = item.isIllustrativeReference
          ? "Illustrative Reference"
          : item.sourceLabel || "Company Project";

        card.innerHTML = `
          <button type="button" class="gallery-card__trigger" aria-label="View larger photograph: ${item.title}">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" decoding="async" />
            <span class="gallery-card__tag">${item.categoryLabel}</span>
            <span class="gallery-card__ref-badge">${badgeText}</span>
          </button>
          <div class="gallery-card__body">
            <h3 class="gallery-card__title">${item.title}</h3>
            <p class="gallery-card__desc">${item.description}</p>
          </div>
        `;

        const trigger = card.querySelector(".gallery-card__trigger");
        trigger.addEventListener("click", () => openLightbox(index, trigger));
        gridContainer.appendChild(card);
      });
    }

    if (filterContainer && Array.isArray(window.BIDHAN_GALLERY_CATEGORIES)) {
      filterContainer.innerHTML = "";
      window.BIDHAN_GALLERY_CATEGORIES.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter-btn${cat.id === activeCategory ? " is-active" : ""}`;
        btn.setAttribute("aria-pressed", String(cat.id === activeCategory));
        btn.textContent = cat.label;
        btn.addEventListener("click", () => {
          activeCategory = cat.id;
          filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
            b.classList.remove("is-active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
          renderCards();
        });
        filterContainer.appendChild(btn);
      });
    }

    renderCards();
  }

  function initContactForm() {
    const form = document.getElementById("enquiry-form");
    if (!form) return;

    const statusBox = document.getElementById("form-status");
    const serviceSelect = document.getElementById("enquiry-service");
    const submitBtn = document.getElementById("enquiry-submit");
    const loadedAt = Date.now();

    // Populate service options from config if empty or sync query param
    if (serviceSelect && Array.isArray(config.services)) {
      const existingValues = new Set(
        Array.from(serviceSelect.options).map((o) => o.value)
      );
      config.services.forEach((svc) => {
        if (!existingValues.has(svc.id)) {
          const opt = document.createElement("option");
          opt.value = svc.id;
          opt.textContent = svc.label;
          serviceSelect.appendChild(opt);
        }
      });

      const params = new URLSearchParams(window.location.search);
      const preselect = params.get("service");
      if (preselect && Array.from(serviceSelect.options).some((o) => o.value === preselect)) {
        serviceSelect.value = preselect;
      }
    }

    function setFieldError(inputId, message) {
      const input = document.getElementById(inputId);
      const errEl = document.getElementById(`${inputId}-error`);
      if (input) {
        input.setAttribute("aria-invalid", message ? "true" : "false");
      }
      if (errEl) {
        errEl.textContent = message || "";
      }
    }

    function clearStatus() {
      statusBox.className = "form-status";
      statusBox.innerHTML = "";
    }

    // Clear per-field validation messages immediately when the user edits a field
    ["enquiry-name", "enquiry-phone", "enquiry-email", "enquiry-service", "enquiry-location", "enquiry-details"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        if (el.getAttribute("aria-invalid") === "true") {
          setFieldError(id, "");
        }
      });
    });

    function validateForm() {
      const fullName = form.fullName.value.trim();
      const phone = form.phone.value.trim();
      const email = form.email.value.trim();
      const service = form.service.value.trim();
      const location = form.location.value.trim();
      const details = form.details.value.trim();

      let valid = true;

      if (fullName.length < 2) {
        setFieldError("enquiry-name", "Please enter your full name.");
        valid = false;
      } else {
        setFieldError("enquiry-name", "");
      }

      const phoneDigits = phone.replace(/[^\d+]/g, "");
      if (phoneDigits.length < 7 || phoneDigits.length > 18) {
        setFieldError("enquiry-phone", "Please enter a valid contact phone number.");
        valid = false;
      } else {
        setFieldError("enquiry-phone", "");
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("enquiry-email", "Please enter a valid email address or leave this field blank.");
        valid = false;
      } else {
        setFieldError("enquiry-email", "");
      }

      if (!service) {
        setFieldError("enquiry-service", "Please select the service you require.");
        valid = false;
      } else {
        setFieldError("enquiry-service", "");
      }

      if (location.length < 2) {
        setFieldError("enquiry-location", "Please enter your site location or area.");
        valid = false;
      } else {
        setFieldError("enquiry-location", "");
      }

      if (details.length < 10) {
        setFieldError(
          "enquiry-details",
          "Please describe your installation, maintenance, or supply requirements (at least 10 characters)."
        );
        valid = false;
      } else {
        setFieldError("enquiry-details", "");
      }

      return {
        valid,
        data: {
          fullName,
          phone,
          email,
          service,
          serviceLabel:
            serviceSelect.options[serviceSelect.selectedIndex]?.textContent || service,
          location,
          details,
          company_website: form.company_website ? form.company_website.value : ""
        }
      };
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearStatus();

      // Anti-spam honeypot & fast-bot guard
      if (form.company_website && form.company_website.value.trim() !== "") {
        return;
      }
      if (Date.now() - loadedAt < 1200) {
        statusBox.className = "form-status form-status--error is-visible";
        statusBox.textContent = "Please take a moment to review your enquiry before submitting.";
        return;
      }

      const result = validateForm();
      if (!result.valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        statusBox.className = "form-status form-status--error is-visible";
        statusBox.textContent = "Please correct the highlighted fields before sending your enquiry.";
        return;
      }

      const d = result.data;
      const formattedMessage = [
        `New Enquiry — ${config.companyName || "BIDHAN ENTERPRISE"}`,
        `Name: ${d.fullName}`,
        `Phone: ${d.phone}`,
        d.email ? `Email: ${d.email}` : null,
        `Service: ${d.serviceLabel}`,
        `Location: ${d.location}`,
        `Requirements: ${d.details}`
      ]
        .filter(Boolean)
        .join("\n");

      // Honest behavior when email/server backend is not yet configured
      if (!config.enquiryForm || !config.enquiryForm.enabled) {
        statusBox.className = "form-status form-status--warning is-visible";
        statusBox.innerHTML = "";

        const heading = document.createElement("strong");
        heading.textContent =
          "Online email delivery is not configured yet on this static deployment.";
        const desc = document.createElement("p");
        desc.style.margin = "8px 0 0";
        desc.textContent =
          "Your enquiry details have been validated, but no email was sent automatically. To reach BIDHAN ENTERPRISE right away, send your prepared enquiry via WhatsApp or copy the summary below. Site administrators can enable direct form submissions via functions/api/enquiry.js (see README.md).";

        const actions = document.createElement("div");
        actions.className = "form-status__actions";

        const waLink = document.createElement("a");
        waLink.className = "btn btn--whatsapp btn--sm";
        waLink.href = buildWhatsAppUrl(formattedMessage);
        waLink.target = "_blank";
        waLink.rel = "noopener noreferrer";
        waLink.textContent = "Send Prepared Enquiry via WhatsApp";

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn--outline-navy btn--sm";
        copyBtn.textContent = "Copy Enquiry Summary";
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(formattedMessage);
            copyBtn.textContent = "Copied to Clipboard";
          } catch (_err) {
            copyBtn.textContent = "Copy Unavailable";
          }
        });

        actions.appendChild(waLink);
        actions.appendChild(copyBtn);
        statusBox.appendChild(heading);
        statusBox.appendChild(desc);
        statusBox.appendChild(actions);
        statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      // Configured backend submission (Cloudflare Pages Function)
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Enquiry...";
      try {
        const response = await fetch(config.enquiryForm.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: d.fullName,
            phone: d.phone,
            email: d.email,
            service: d.serviceLabel,
            location: d.location,
            details: d.details,
            company_website: d.company_website
          })
        });

        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(
            payload.error ||
              "We could not process your enquiry at the moment. Please contact us by phone or WhatsApp."
          );
        }

        statusBox.className = "form-status form-status--success is-visible";
        statusBox.textContent =
          payload.message ||
          "Thank you. Your enquiry has been received by BIDHAN ENTERPRISE. Our team will respond using your provided contact details.";
        form.reset();
      } catch (err) {
        statusBox.className = "form-status form-status--error is-visible";
        statusBox.textContent =
          err.message ||
          "Unable to send your enquiry right now. Please contact us directly via phone or WhatsApp.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Enquiry";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateSiteConfig();
    initHeaderAndNav();
    initRevealAnimations();
    initGallery();
    initContactForm();
  });
})();
