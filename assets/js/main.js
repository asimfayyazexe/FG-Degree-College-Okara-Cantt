// Page Load Text Fade Animation
const setupPageLoadTextAnimation = () => {
  const textElements = document.querySelectorAll(
    "h1, h2, h3, h4, h5, h6, p, li, a, label, button, th, td, input, textarea"
  );

  textElements.forEach((element, index) => {
    element.classList.add("page-load-fade");
    element.style.animationDelay = `${Math.min(index % 8, 6) * 0.04}s`;
  });
};

// Hamburger Menu Toggle
const setupMobileMenu = () => {
  const hamburger = document.querySelector("[data-mobile-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-nav]");
  const overlay = document.querySelector("[data-menu-overlay]");
  if (!hamburger || !mobileMenu || !overlay) return;

  const openIcon = hamburger.querySelector("[data-mobile-menu-icon]");
  const closeIcon = hamburger.querySelector("[data-mobile-close-icon]");

  const closeMenu = () => {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("active");
    overlay.classList.add("hidden");
    overlay.classList.remove("active");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
    if (openIcon) openIcon.classList.remove("hidden");
    if (closeIcon) closeIcon.classList.add("hidden");
  };

  const openMenu = () => {
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("active");
    overlay.classList.remove("hidden");
    overlay.classList.add("active");
    hamburger.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
    hamburger.setAttribute("aria-label", "Close menu");
    if (openIcon) openIcon.classList.add("hidden");
    if (closeIcon) closeIcon.classList.remove("hidden");
  };

  hamburger.addEventListener("click", () => {
    if (mobileMenu.classList.contains("hidden")) openMenu();
    else closeMenu();
  });

  overlay.addEventListener("click", closeMenu);
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
};

// Mobile Dropdown Submenus
const setupMobileDropdowns = () => {
  const dropdownButtons = document.querySelectorAll("[data-mobile-dropdown-toggle]");
  if (!dropdownButtons.length) return;

  dropdownButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const submenu = button.parentElement?.parentElement?.querySelector("[data-mobile-dropdown]");
      if (!submenu) return;

      const isClosed = submenu.classList.contains("hidden");
      submenu.classList.toggle("hidden", !isClosed);
      button.classList.toggle("active", isClosed);
      button.setAttribute("aria-expanded", String(isClosed));
    });
  });
};

// Home Page Hero Image Slider
const setupHeroSlider = () => {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll("[data-hero-slide]"));
  const previous = slider.querySelector("[data-hero-prev]");
  const next = slider.querySelector("[data-hero-next]");
  if (!slides.length) return;

  let current = Math.max(0, slides.findIndex((slide) => slide.classList.contains("active")));
  let timerId;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("active", slideIndex === current);
    });
  };

  const restartTimer = () => {
    window.clearInterval(timerId);
    timerId = window.setInterval(() => showSlide(current + 1), 3000);
  };

  previous?.addEventListener("click", () => {
    showSlide(current - 1);
    restartTimer();
  });

  next?.addEventListener("click", () => {
    showSlide(current + 1);
    restartTimer();
  });

  if (slides.length > 1) restartTimer();
};

// Affiliation Logo Slider
const setupAffiliationSlider = () => {
  const slider = document.querySelector("[data-affiliation-slider]");
  if (!slider) return;
};

// Video Play Button Overlay
const setupVideoPlayers = () => {
  const videoShells = document.querySelectorAll("[data-video-shell]");
  if (!videoShells.length) return;

  videoShells.forEach((shell) => {
    const video = shell.querySelector("[data-video]");
    const overlay = shell.querySelector("[data-video-overlay]");
    if (!video || !overlay) return;

    const showOverlay = () => {
      overlay.classList.remove("hidden");
      video.removeAttribute("controls");
    };

    const hideOverlay = () => {
      overlay.classList.add("hidden");
      video.setAttribute("controls", "controls");
    };

    overlay.addEventListener("click", (event) => {
      event.stopPropagation();
      video.play();
    });

    video.addEventListener("play", hideOverlay);
    video.addEventListener("ended", showOverlay);
    video.addEventListener("pause", () => {
      if (!video.ended) showOverlay();
    });

    video.addEventListener("click", (event) => {
      if (video.paused) return;
      const bounds = video.getBoundingClientRect();
      if (video.controls && event.clientY > bounds.bottom - 56) return;
      video.pause();
      event.preventDefault();
      event.stopPropagation();
    });

    if (video.paused) showOverlay();
    else hideOverlay();
  });
};

// Event Gallery Lightbox
const setupGalleryLightbox = () => {
  const galleryItems = Array.from(document.querySelectorAll(".event-gallery .gallery-card-main"));
  const lightbox = document.querySelector("[data-gallery-lightbox]");
  if (!galleryItems.length || !lightbox) return;

  const lightboxImage = lightbox.querySelector("[data-gallery-lightbox-image]");
  const caption = lightbox.querySelector("[data-gallery-lightbox-caption]");
  const closeButton = lightbox.querySelector("[data-gallery-close]");
  const previousButton = lightbox.querySelector("[data-gallery-previous]");
  const nextButton = lightbox.querySelector("[data-gallery-next]");
  let activeIndex = 0;
  let returnFocus;

  const setActiveImage = (index) => {
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    const image = item.querySelector(".gallery-image");
    const title = item.parentElement?.querySelector(".gallery-subheading")?.textContent.trim() || image?.alt || "Gallery image";
    if (!image || !lightboxImage || !caption) return;

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt === "Broken" ? title : image.alt;
    caption.textContent = title;
  };

  const closeLightbox = () => {
    lightbox.classList.add("hidden");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gallery-lightbox-open");
    returnFocus?.focus();
  };

  const openLightbox = (index, trigger) => {
    returnFocus = trigger;
    setActiveImage(index);
    lightbox.classList.remove("hidden");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("gallery-lightbox-open");
    closeButton?.focus();
  };

  galleryItems.forEach((item, index) => {
    const title = item.parentElement?.querySelector(".gallery-subheading")?.textContent.trim() || "gallery image";
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", `View enlarged image: ${title}`);
    item.addEventListener("click", () => openLightbox(index, item));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index, item);
      }
    });
  });

  closeButton?.addEventListener("click", closeLightbox);
  previousButton?.addEventListener("click", () => setActiveImage(activeIndex - 1));
  nextButton?.addEventListener("click", () => setActiveImage(activeIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (lightbox.classList.contains("hidden")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") setActiveImage(activeIndex - 1);
    if (event.key === "ArrowRight") setActiveImage(activeIndex + 1);
  });
};

// Program Tabs
const setupProgramTabs = () => {
  const buttons = Array.from(document.querySelectorAll("[data-program-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-program-panel]"));
  if (!buttons.length || !panels.length) return;

  const classList = (value) => (value || "").split(/\s+/).filter(Boolean);
  const normalizeTab = (tab) => (tab === "bs" ? "bscs" : tab || "bscs");

  const setTab = (tab) => {
    const activeTab = normalizeTab(tab);

    buttons.forEach((button) => {
      const isActive = button.dataset.programTab === activeTab;
      button.classList.remove(
        ...classList(button.dataset.activeClass),
        ...classList(button.dataset.inactiveClass)
      );
      button.classList.add(
        ...classList(isActive ? button.dataset.activeClass : button.dataset.inactiveClass)
      );
      button.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.dataset.programPanel !== activeTab);
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.programTab;
      setTab(tab);
      if (tab) history.replaceState(null, "", "#" + tab);
    });
  });

  setTab(normalizeTab(window.location.hash.replace("#", "")));
};

// Contact Form Success Message
const setupContactForm = () => {
  const idle = document.querySelector("[data-contact-idle]");
  const form = document.querySelector("[data-contact-form]");
  const success = document.querySelector("[data-form-success]");
  const reset = document.querySelector("[data-form-reset]");
  const submit = document.querySelector("[data-contact-submit]");
  if (!idle || !form || !success || !submit) return;

  const originalButtonHtml = submit.innerHTML;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submit.disabled = true;
    submit.innerHTML = '<span class="sending-label">Sending...</span>';

    window.setTimeout(() => {
      idle.classList.add("hidden");
      success.classList.remove("hidden");
      success.classList.add("active");
      submit.disabled = false;
      submit.innerHTML = originalButtonHtml;
    }, 1500);
  });

  reset?.addEventListener("click", () => {
    form.reset();
    success.classList.add("hidden");
    success.classList.remove("active");
    idle.classList.remove("hidden");
  });
};

document.addEventListener("DOMContentLoaded", () => {
  setupPageLoadTextAnimation();
  setupMobileMenu();
  setupMobileDropdowns();
  setupHeroSlider();
  setupAffiliationSlider();
  setupVideoPlayers();
  setupGalleryLightbox();
  setupProgramTabs();
  setupContactForm();
});
