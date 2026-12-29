/**
 * Ghats of Silence — Storefront Configuration
 * ------------------------------------------------------------
 * SECURITY & DELIVERY NOTE:
 * Never place a free direct download URL to GhatsOfSilence-v8-Windows-x64.zip
 * inside client-side JS or this public repository. Use a hosted payment checkout
 * (Razorpay Payment Page / Stripe Payment Link) that reveals your private digital
 * fulfillment link only AFTER payment succeeds.
 */
window.STORE_CONFIG = {
  gameTitle: "Ghats of Silence",
  edition: "v8 Grand Expedition — Windows PC (64-bit)",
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

  packageFileName: "GhatsOfSilence-v8-Windows-x64.zip",
  packageSizeLabel: "216.9 MB (227,400,702 bytes)",
  packageVersion: "v8.0",
  packageSha256: "63D284BEEB583224E70672D3C719EDE554593C21CC2BFC79247217C83A380062",

  publisherName: "CS GROUP (Neeraj Narwariya • eric@7)",
  supportEmail: "nnote2331@gmail.com",
  repoUrl: "https://github.com/vaishnavinarwariya461-create/ghats-of-silence"
};
