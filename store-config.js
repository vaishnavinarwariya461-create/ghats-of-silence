/**
 * Ghats of Silence — Storefront Configuration
 * ------------------------------------------------------------
 * SECURITY & DELIVERY NOTE:
 * Never place a free direct download URL to GhatsOfSilence-Setup-v8.exe
 * inside client-side JS or this public repository. Use a hosted payment checkout
 * (Razorpay Payment Page / Stripe Payment Link) that reveals your private digital
 * fulfillment link only AFTER payment succeeds.
 */
window.STORE_CONFIG = {
  gameTitle: "Ghats of Silence",
  edition: "v8 Grand Expedition — Windows PC (64-bit) Setup",
  priceInr: 50,
  currencySymbol: "₹",
  currencyCode: "INR",

  /**
   * Paste your live payment link below when ready to accept live ₹50 UPI/Card payments:
   * - Razorpay Payment Page (recommended for India ₹50 UPI): "https://rzp.io/l/your-page-id"
   * - Stripe Payment Link: "https://buy.stripe.com/your-link-id"
   * Leave as "" until your gateway + post-payment delivery link are configured.
   */
  checkoutUrl: "",

  packageFileName: "GhatsOfSilence-Setup-v8.exe",
  packageSizeLabel: "205.1 MB (215,093,457 bytes)",
  packageVersion: "v8.0",
  packageSha256: "AA0B60E4F3F74BC5D87894A43A2F74EFFBF922609DB015C865226137403B8D1C",

  publisherName: "CS GROUP (Neeraj Narwariya • eric@7)",
  supportEmail: "nnote2331@gmail.com",
  repoUrl: "https://github.com/vaishnavinarwariya461-create/ghats-of-silence"
};
