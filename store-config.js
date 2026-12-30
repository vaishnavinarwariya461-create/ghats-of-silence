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
  edition: "v8 Grand Expedition — Windows PC (64-bit) Setup",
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

  packageFileName: "GhatsOfSilence-Setup-v8.exe",
  packageSizeLabel: "203.1 MB (212,942,645 bytes)",
  packageVersion: "v8.0",
  packageSha256: "D7135ED058D5FFDA0F01EC19B66510C918D083413575437A2C98D133FE11D834",

  publisherName: "CS GROUP (Neeraj Narwariya • eric@7)",
  supportEmail: "nnote2331@gmail.com",
  repoUrl: "https://github.com/vaishnavinarwariya461-create/ghats-of-silence"
};
