(function () {
  "use strict";

  const cfg = window.STORE_CONFIG || {};
  const priceDisplay = `${cfg.currencySymbol || "₹"}${cfg.priceInr || 50}`;
  const fallbackPlatforms = {
    windows: {
      id: "windows",
      label: "Windows PC (64-bit) Setup",
      badge: "WINDOWS 10 / 11 (64-BIT)",
      packageFileName: cfg.packageFileName || "GhatsOfSilence-Setup-v8.exe",
      packageSizeLabel: cfg.packageSizeLabel || "203.1 MB",
      packageSha256: cfg.packageSha256 || ""
    },
    android: {
      id: "android",
      label: "Android Mobile (ARM64) APK",
      badge: "ANDROID 10+ (ARM64)",
      packageFileName: "GhatsOfSilence-v8-Android.apk",
      packageSizeLabel: "212.1 MB (222,426,888 bytes)",
      packageSha256: "D71D3245BC51114C512683CEE5B836F9E8EEC784F9FEC119302513E30BF06FDD"
    }
  };
  const platformsMap = cfg.platforms || fallbackPlatforms;
  let selectedPlatform = /android/i.test(navigator.userAgent || "") && platformsMap.android
    ? "android"
    : (platformsMap[cfg.defaultPlatform] ? cfg.defaultPlatform : "windows");

  function activePlat() {
    return platformsMap[selectedPlatform] || platformsMap.windows || fallbackPlatforms.windows;
  }

  function applyPlatformUi() {
    const plat = activePlat();
    document.querySelectorAll(".js-platform-option").forEach((btn) => {
      const match = btn.getAttribute("data-platform") === plat.id;
      btn.classList.toggle("is-selected", match);
      btn.setAttribute("aria-pressed", String(match));
    });
    document.querySelectorAll(".js-price-tag").forEach((el) => {
      el.textContent = priceDisplay;
    });
    document.querySelectorAll(".js-pkg-name").forEach((el) => {
      el.textContent = plat.packageFileName;
    });
    document.querySelectorAll(".js-pkg-size").forEach((el) => {
      el.textContent = plat.packageSizeLabel;
    });
    document.querySelectorAll(".js-pkg-sha").forEach((el) => {
      el.textContent = plat.packageSha256;
    });
    document.querySelectorAll(".js-edition-text").forEach((el) => {
      el.textContent = `v8 Grand Expedition — ${plat.label}`;
    });
    document.querySelectorAll(".js-selected-badge").forEach((el) => {
      el.textContent = plat.badge;
    });
    document.querySelectorAll(".js-buy-cta-label").forEach((el) => {
      el.textContent = plat.id === "android" ? "Buy Android APK" : "Buy Windows PC Game";
    });
    const dlLink = document.getElementById("workerDownloadLink");
    if (dlLink) {
      dlLink.textContent = `Download ${plat.packageFileName}`;
    }
  }

  document.querySelectorAll(".js-platform-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-platform");
      if (next && platformsMap[next]) {
        selectedPlatform = next;
        applyPlatformUi();
        const successBox = document.getElementById("workerSuccessBox");
        if (successBox) successBox.hidden = true;
      }
    });
  });

  applyPlatformUi();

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
  const workerBox = document.getElementById("workerCheckoutBox");
  const checkoutBox = document.getElementById("checkoutConfiguredBox");
  const pendingBox = document.getElementById("checkoutPendingBox");
  const redirectBtn = document.getElementById("checkoutRedirectBtn");
  const workerApiUrl = typeof cfg.workerApiUrl === "string" ? cfg.workerApiUrl.trim().replace(/\/+$/, "") : "";
  const hasWorkerUrl = /^https?:\/\//i.test(workerApiUrl);
  const hasCheckoutUrl = typeof cfg.checkoutUrl === "string" && /^https?:\/\//i.test(cfg.checkoutUrl.trim());

  if (workerBox && checkoutBox && pendingBox && redirectBtn) {
    if (hasWorkerUrl) {
      workerBox.hidden = false;
      checkoutBox.hidden = true;
      pendingBox.hidden = true;
    } else if (hasCheckoutUrl) {
      redirectBtn.href = cfg.checkoutUrl.trim();
      workerBox.hidden = true;
      checkoutBox.hidden = false;
      pendingBox.hidden = true;
    } else {
      workerBox.hidden = true;
      checkoutBox.hidden = true;
      pendingBox.hidden = false;
    }
  }

  let razorpaySdkPromise = null;
  function loadRazorpaySdk() {
    if (window.Razorpay) return Promise.resolve(window.Razorpay);
    if (razorpaySdkPromise) return razorpaySdkPromise;
    razorpaySdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(window.Razorpay);
      script.onerror = () => reject(new Error("Could not load Razorpay Checkout SDK"));
      document.head.appendChild(script);
    });
    return razorpaySdkPromise;
  }

  const workerPayBtn = document.getElementById("workerPayBtn");
  const workerStatusMsg = document.getElementById("workerStatusMsg");
  const workerSuccessBox = document.getElementById("workerSuccessBox");
  const workerDownloadLink = document.getElementById("workerDownloadLink");
  const buyerEmailInput = document.getElementById("buyerEmailInput");

  function setWorkerStatus(text, isError) {
    if (!workerStatusMsg) return;
    workerStatusMsg.textContent = text;
    workerStatusMsg.classList.toggle("is-error", Boolean(isError));
    workerStatusMsg.hidden = !text;
  }

  if (workerPayBtn && hasWorkerUrl) {
    workerPayBtn.addEventListener("click", async () => {
      workerPayBtn.disabled = true;
      if (workerSuccessBox) workerSuccessBox.hidden = true;
      setWorkerStatus("Creating secure ₹50 order...", false);
      try {
        const email = buyerEmailInput ? buyerEmailInput.value.trim() : "";
        const expectedAmountPaise = Math.round((cfg.priceInr || 50) * 100);
        const chosenPlat = activePlat();
        const [orderRes, RazorpayCtor] = await Promise.all([
          fetch(`${workerApiUrl}/api/create-order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: expectedAmountPaise,
              currency: cfg.currencyCode || "INR",
              platform: chosenPlat.id,
              email
            })
          }),
          loadRazorpaySdk()
        ]);
        if (!orderRes.ok) {
          const errPayload = await orderRes.json().catch(() => null);
          throw new Error(errPayload?.error || "Could not initialize ₹50 order with checkout server.");
        }
        const orderData = await orderRes.json();
        const orderId = orderData.order_id || orderData.orderId;
        setWorkerStatus(`Complete ${priceDisplay} UPI/card payment for ${chosenPlat.label}...`, false);

        const rzp = new RazorpayCtor({
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: cfg.gameTitle || "Ghats of Silence",
          description: `${chosenPlat.label} — Option B License`,
          order_id: orderId,
          prefill: email ? { email } : undefined,
          theme: { color: "#d9ab4e" },
          modal: {
            ondismiss: () => {
              workerPayBtn.disabled = false;
              setWorkerStatus("Payment cancelled.", false);
            }
          },
          handler: async (response) => {
            setWorkerStatus("Verifying payment signature...", false);
            try {
              const verifyRes = await fetch(`${workerApiUrl}/api/verify-payment`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature
                })
              });
              if (!verifyRes.ok) {
                const verifyErrJson = await verifyRes.json().catch(() => null);
                throw new Error(verifyErrJson?.error || "Payment verification failed. Contact nnote2331@gmail.com with your receipt.");
              }
              const verified = await verifyRes.json();
              if (workerDownloadLink && workerSuccessBox) {
                workerDownloadLink.textContent = `Download ${verified.fileName || chosenPlat.packageFileName}`;
                workerDownloadLink.href = verified.downloadUrl;
                workerSuccessBox.hidden = false;
              }
              setWorkerStatus("", false);
              window.location.assign(verified.downloadUrl);
            } catch (verifyErr) {
              setWorkerStatus(verifyErr.message || "Verification error.", true);
            } finally {
              workerPayBtn.disabled = false;
            }
          }
        });
        rzp.on("payment.failed", (failedResp) => {
          const reason = failedResp?.error?.description || failedResp?.error?.reason || "Payment failed. Please try again.";
          setWorkerStatus(`Payment failed: ${reason}`, true);
          workerPayBtn.disabled = false;
        });
        rzp.open();
      } catch (err) {
        setWorkerStatus(err.message || "Checkout unavailable.", true);
        workerPayBtn.disabled = false;
      }
    });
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
      const plat = activePlat();
      const sha = plat.packageSha256 || cfg.packageSha256 || "";
      if (!sha) return;
      try {
        await navigator.clipboard.writeText(sha);
        showToast(`${plat.packageFileName} SHA-256 copied to clipboard.`);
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
