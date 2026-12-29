(function () {
  "use strict";

  const cfg = window.STORE_CONFIG || {};
  const priceDisplay = `${cfg.currencySymbol || "₹"}${cfg.priceInr || 50}`;

  // Hydrate price, checksum, file metadata
  document.querySelectorAll(".js-price-tag").forEach((el) => {
    el.textContent = priceDisplay;
  });
  document.querySelectorAll(".js-pkg-name").forEach((el) => {
    el.textContent = cfg.packageFileName || "GhatsOfSilence-Setup-v8.exe";
  });
  document.querySelectorAll(".js-pkg-size").forEach((el) => {
    el.textContent = cfg.packageSizeLabel || "205.1 MB";
  });
  document.querySelectorAll(".js-pkg-sha").forEach((el) => {
    el.textContent = cfg.packageSha256 || "";
  });
  document.querySelectorAll(".js-edition-text").forEach((el) => {
    el.textContent = cfg.edition || "v8 Grand Expedition — Windows PC (64-bit) Setup";
  });
  document.querySelectorAll(".js-publisher").forEach((el) => {
    el.textContent = cfg.publisherName || "CS GROUP (Neeraj Narwariya • eric@7)";
  });
  document.querySelectorAll(".js-support-link").forEach((el) => {
    const email = (cfg.supportEmail || "nnote2331@gmail.com").trim();
    el.textContent = email;
    el.setAttribute("href", `mailto:${email}`);
  });
  const yearNow = document.getElementById("yearNow");
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  // Configure checkout gateway state cleanly without faking payment or leaking free builds
  const checkoutBox = document.getElementById("checkoutConfiguredBox");
  const pendingBox = document.getElementById("checkoutPendingBox");
  const redirectBtn = document.getElementById("checkoutRedirectBtn");
  const hasCheckoutUrl = typeof cfg.checkoutUrl === "string" && /^https?:\/\//i.test(cfg.checkoutUrl.trim());

  if (checkoutBox && pendingBox && redirectBtn) {
    if (hasCheckoutUrl) {
      redirectBtn.href = cfg.checkoutUrl.trim();
      checkoutBox.hidden = false;
      pendingBox.hidden = true;
    } else {
      checkoutBox.hidden = true;
      pendingBox.hidden = false;
    }
  }

  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Toast feedback
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Copy SHA-256 checksum
  document.querySelectorAll(".js-copy-sha").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const sha = cfg.packageSha256 || "";
      if (!sha) return;
      try {
        await navigator.clipboard.writeText(sha);
        showToast("SHA-256 checksum copied to clipboard.");
      } catch (_err) {
        showToast(`SHA-256: ${sha.slice(0, 16)}...`);
      }
    });
  });

  // Modals
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    const anyOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".js-buy-trigger").forEach((el) => {
    el.addEventListener("click", () => openModal("buyModal"));
  });

  document.querySelectorAll(".js-terms-trigger").forEach((el) => {
    el.addEventListener("click", () => openModal("termsModal"));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  // Gallery + Lightbox
  const thumbs = Array.from(document.querySelectorAll(".thumb-card"));
  const featuredImg = document.getElementById("featuredImg");
  const featuredCaption = document.getElementById("featuredCaption");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  let activeIndex = 0;

  function selectGalleryItem(idx) {
    if (!thumbs.length) return;
    activeIndex = (idx + thumbs.length) % thumbs.length;
    thumbs.forEach((btn, i) => btn.classList.toggle("is-active", i === activeIndex));
    const active = thumbs[activeIndex];
    const src = active.getAttribute("data-src") || "";
    const title = active.getAttribute("data-title") || "";
    const desc = active.getAttribute("data-desc") || "";

    if (featuredImg) {
      featuredImg.src = src;
      featuredImg.alt = title;
    }
    if (featuredCaption) {
      featuredCaption.innerHTML = "";
      const strong = document.createElement("strong");
      strong.textContent = title;
      const span = document.createElement("span");
      span.textContent = desc;
      featuredCaption.appendChild(strong);
      featuredCaption.appendChild(span);
    }
    if (lbImg) {
      lbImg.src = src;
      lbImg.alt = title;
    }
    if (lbCaption) {
      lbCaption.textContent = `${title} — ${desc}`;
    }
  }

  thumbs.forEach((btn, idx) => {
    btn.addEventListener("click", () => selectGalleryItem(idx));
  });

  const featuredFrame = document.querySelector(".featured-frame");
  if (featuredFrame) {
    featuredFrame.addEventListener("click", () => {
      selectGalleryItem(activeIndex);
      openModal("lightboxModal");
    });
  }

  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  if (lbPrev) lbPrev.addEventListener("click", () => selectGalleryItem(activeIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => selectGalleryItem(activeIndex + 1));

  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("lightboxModal");
    if (e.key === "Escape") {
      ["buyModal", "termsModal", "lightboxModal"].forEach(closeModal);
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowLeft") selectGalleryItem(activeIndex - 1);
      if (e.key === "ArrowRight") selectGalleryItem(activeIndex + 1);
    }
  });
})();
