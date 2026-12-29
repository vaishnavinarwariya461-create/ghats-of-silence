# Ghats of Silence — Official Storefront (`v8 Grand Expedition`)

This repository hosts the public storefront and showcase website for **Ghats of Silence** by **CS GROUP (Neeraj Narwariya • eric@7)**, a native Windows 64-bit third-person action-adventure built with Godot 4.8 (Forward+ Vulkan), Jolt Physics, and Terrain3D.

- **Publisher:** `CS GROUP (Neeraj Narwariya • eric@7)`
- **Support Email:** `nnote2331@gmail.com`
- **Edition:** `v8 Grand Expedition (Windows 64-bit)`
- **Price:** ₹50 INR (one-time DRM-free digital license)
- **Archive Checksum (SHA-256):** `63D284BEEB583224E70672D3C719EDE554593C21CC2BFC79247217C83A380062`

## Notice Regarding Game Binaries
The commercial distribution package (`GhatsOfSilence-v8-Windows-x64.zip`) and game project source files are intentionally **not** stored in this public repository.

### Storefront Owner Setup (Activating Live ₹50 Payments)
1. Upload your private `GhatsOfSilence-v8-Windows-x64.zip` (`216.9 MB`) to a private/unlisted fulfillment host (e.g., Cloudflare R2 signed link, Razorpay Digital Download / File Delivery, or unlisted delivery URL).
2. Create a **₹50 INR** checkout page in **Razorpay Payment Pages** (supports UPI, Cards, NetBanking) or **Stripe Payment Links**, and configure the post-payment redirect / digital receipt to deliver your download link.
3. Open `store-config.js`, set `checkoutUrl` to your live payment URL, and optionally set `supportEmail`, then commit and push to `main`.

See [TERMS.md](./TERMS.md) for purchase terms and open-source/CC0 attributions.
