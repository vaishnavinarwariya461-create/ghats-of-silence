# Ghats of Silence — Official Storefront (`v8 Grand Expedition`)

This repository hosts the public storefront and showcase website for **Ghats of Silence** by **CS GROUP (Neeraj Narwariya • eric@7)**, a native third-person action-adventure built with Godot 4.8 (Vulkan), Jolt Physics, and Terrain3D for **Windows 64-bit PC** and **Android ARM64**.

- **Publisher:** `CS GROUP (Neeraj Narwariya • eric@7)`
- **Support Email:** `nnote2331@gmail.com`
- **Editions:** `v8 Grand Expedition (Windows PC .exe & Android ARM64 .apk — Option B per-platform checkout)`
- **Price:** ₹50 INR per platform license (DRM-free offline play)
- **Windows Setup (`GhatsOfSilence-Setup-v8.exe`) SHA-256:** `702371474008A3DF9177992E93B645A186C110F955C200B13567E81B5A90D350`
- **Android APK (`GhatsOfSilence-v8-Android.apk`) SHA-256:** `D71D3245BC51114C512683CEE5B836F9E8EEC784F9FEC119302513E30BF06FDD`

## Notice Regarding Game Binaries
The commercial AES-256 encrypted Windows installer (`GhatsOfSilence-Setup-v8.exe`), Android APK (`GhatsOfSilence-v8-Android.apk`), and game project source files are intentionally **not** stored in this public repository.

### Storefront Owner Setup (Automated ₹50 UPI + Auto Download)
1. Upload both `GhatsOfSilence-Setup-v8.exe` (`195.6 MB`) and `GhatsOfSilence-v8-Android.apk` (`212.1 MB`) to your private **Cloudflare R2 (`ghats-of-silence-private`)** bucket.
2. Ensure Razorpay `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET` secrets are active in your Cloudflare Worker (`ghats-of-silence-checkout`).
3. Buyers select Windows PC or Android Mobile before Razorpay checkout, and the Worker issues a 15-minute signed download URL locked to the purchased build.

See [TERMS.md](./TERMS.md) for purchase terms and open-source/CC0 attributions.
