# Ghats of Silence — Official Storefront (`v8 Grand Expedition`)

This repository hosts the public storefront and showcase website for **Ghats of Silence** by **CS GROUP (Neeraj Narwariya • eric@7)**, a native Windows 64-bit third-person action-adventure built with Godot 4.8 (Forward+ Vulkan), Jolt Physics, and Terrain3D.

- **Publisher:** `CS GROUP (Neeraj Narwariya • eric@7)`
- **Support Email:** `nnote2331@gmail.com`
- **Edition:** `v8 Grand Expedition (Windows 64-bit Setup)`
- **Price:** ₹50 INR (one-time DRM-free digital license)
- **Installer Checksum (SHA-256):** `D7135ED058D5FFDA0F01EC19B66510C918D083413575437A2C98D133FE11D834`

## Notice Regarding Game Binaries
The commercial AES-256 encrypted Windows installer (`GhatsOfSilence-Setup-v8.exe`) and game project source files are intentionally **not** stored in this public repository.

### Storefront Owner Setup (Automated ₹50 UPI + Auto Download)
1. Upload your private `GhatsOfSilence-Setup-v8.exe` (`203.1 MB`) to an automated digital delivery host (e.g., **Cloudflare R2 + Worker HMAC verifier** in local `checkout-worker/`, **Razorpay Payment Pages**, or **Cosmofeed / Topmate**).
2. Enable **₹50 INR** checkout with automated UPI/Card verification so buyers receive the download link automatically without manual checking.
3. Open `store-config.js`, set either `workerApiUrl` (for Razorpay Standard UPI Checkout + Cloudflare Worker) or `checkoutUrl` (for hosted checkout), then commit and push to `main`.

See [TERMS.md](./TERMS.md) for purchase terms and open-source/CC0 attributions.
