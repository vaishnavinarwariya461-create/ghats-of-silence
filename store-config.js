/**
 * Ghats of Silence — Storefront Configuration
 * ------------------------------------------------------------
 * SECURITY & DELIVERY NOTE:
 * Never place a free direct download URL to GhatsOfSilence-Setup-v8.exe
 * inside client-side JS or this public repository. Use a hosted payment checkout
 * (Razorpay Payment Page, Cosmofeed, or Cloudflare Worker + R2) that reveals
 * your private digital fulfillment link only AFTER payment succeeds.
 */
window.STORE_CONFIG = {
  gameTitle: "Ghats of Silence",
  edition: "v8 Grand Expedition — Windows PC (64-bit) & Android (ARM64)",
  priceInr: 50,
  currencySymbol: "₹",
  currencyCode: "INR",

  /**
   * AUTOMATED CHECKOUT OPTIONS (pick ONE when ready; ₹0 monthly cost):
   *
   * Option A — Custom On-Site Razorpay UPI + Cloudflare R2 Worker (Recommended):
   *   Deploy C:\GhatsOfSilence\checkout-worker and paste your live Worker base URL below
   *   e.g. "https://ghats-of-silence-checkout.yourname.workers.dev"
   */
  workerApiUrl: "https://ghats-of-silence-checkout.cs-group-neeraj.workers.dev",

  /**
   * Option B — Hosted Checkout Page Fallback:
   *   Paste a Razorpay Payment Page ("https://rzp.io/l/...") or Cosmofeed/Topmate URL.
   * Leave both empty ("") until your gateway + private file host are live.
   */
  checkoutUrl: "",

  defaultPlatform: "windows",
  platforms: {
    windows: {
      id: "windows",
      label: "Windows PC (64-bit) Setup",
      shortLabel: "Windows PC (.exe)",
      badge: "WINDOWS 10 / 11 (64-BIT)",
      packageFileName: "GhatsOfSilence-Setup-v8.exe",
      packageSizeLabel: "195.3 MB (204,798,303 bytes)",
      packageSha256: "588026AB254D62130748A2F9455D5897500395F774B1505D1BD7F51E06EC9E38"
    },
    android: {
      id: "android",
      label: "Android Mobile (ARM64) APK",
      shortLabel: "Android Mobile (.apk)",
      badge: "ANDROID 10+ (ARM64 VULKAN)",
      packageFileName: "GhatsOfSilence-v8-Android.apk",
      packageSizeLabel: "212.2 MB (222,486,828 bytes)",
      packageSha256: "E140FE88AF978B7E418B990297A2D923F2F74A59A0F5161F2E4BF2A5DD694C84"
    }
  },

  packageFileName: "GhatsOfSilence-Setup-v8.exe",
  packageSizeLabel: "195.3 MB (204,798,303 bytes)",
  packageVersion: "v8.2",
  packageSha256: "588026AB254D62130748A2F9455D5897500395F774B1505D1BD7F51E06EC9E38",

  publisherName: "CS GROUP (Neeraj Narwariya • eric@7)",
  supportEmail: "nnote2331@gmail.com",
  repoUrl: "https://github.com/vaishnavinarwariya461-create/ghats-of-silence"
};
