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
      packageSizeLabel: "195.6 MB (205,092,214 bytes)",
      packageSha256: "702371474008A3DF9177992E93B645A186C110F955C200B13567E81B5A90D350"
    },
    android: {
      id: "android",
      label: "Android Mobile (ARM64) APK",
      shortLabel: "Android Mobile (.apk)",
      badge: "ANDROID 10+ (ARM64 VULKAN)",
      packageFileName: "GhatsOfSilence-v8-Android.apk",
      packageSizeLabel: "212.1 MB (222,426,888 bytes)",
      packageSha256: "D71D3245BC51114C512683CEE5B836F9E8EEC784F9FEC119302513E30BF06FDD"
    }
  },

  packageFileName: "GhatsOfSilence-Setup-v8.exe",
  packageSizeLabel: "195.6 MB (205,092,214 bytes)",
  packageVersion: "v8.0",
  packageSha256: "702371474008A3DF9177992E93B645A186C110F955C200B13567E81B5A90D350",

  publisherName: "CS GROUP (Neeraj Narwariya • eric@7)",
  supportEmail: "nnote2331@gmail.com",
  repoUrl: "https://github.com/vaishnavinarwariya461-create/ghats-of-silence"
};
