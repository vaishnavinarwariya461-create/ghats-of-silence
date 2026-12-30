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
      packageSizeLabel: "195.3 MB (204,757,757 bytes)",
      packageSha256: "04FD248149E6457F3CA5E3D96BEB7FCB96F1BDE52053B030EC9FC7F94E90BD12"
    },
    android: {
      id: "android",
      label: "Android Mobile (ARM64) APK",
      shortLabel: "Android Mobile (.apk)",
      badge: "ANDROID 10+ (ARM64 VULKAN)",
      packageFileName: "GhatsOfSilence-v8-Android.apk",
      packageSizeLabel: "212.2 MB (222,458,156 bytes)",
      packageSha256: "BCD9B717FE6A4F2D9496FE324AEA9E9E3E83F5295B1F824E94EBF042D76A9DAF"
    }
  },

  packageFileName: "GhatsOfSilence-Setup-v8.exe",
  packageSizeLabel: "195.3 MB (204,757,757 bytes)",
  packageVersion: "v8.1",
  packageSha256: "04FD248149E6457F3CA5E3D96BEB7FCB96F1BDE52053B030EC9FC7F94E90BD12",

  publisherName: "CS GROUP (Neeraj Narwariya • eric@7)",
  supportEmail: "nnote2331@gmail.com",
  repoUrl: "https://github.com/vaishnavinarwariya461-create/ghats-of-silence"
};
