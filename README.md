# GozcuGames — Website (`gozcugames.github.io`)

Unified static website for **GozcuGames — Alif Ba Adventure**, preserving direct standalone URLs for **Privacy Policy** and **Contact**.

## Pages & Direct URLs
- Main Site: `https://gozcugames.github.io/` (`index.html`)
- Privacy Policy: `https://gozcugames.github.io/privacyPolicy/` (`privacyPolicy/index.html`)
- Contact: `https://gozcugames.github.io/contact/` (`contact/index.html`)

## Deploy to GitHub Pages (Recommended: Single Repo)
1. Create a public repository named **`gozcugames.github.io`** under the `gozcugames` GitHub account.
2. Push this folder's contents to `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "Launch GozcuGames main site, privacyPolicy and contact"
   git remote add origin https://github.com/gozcugames/gozcugames.github.io.git
   git push -u origin main
   ```
3. In `gozcugames.github.io` → **Settings → Pages**, set Source to **GitHub Actions** (the included `.github/workflows/static.yml` deploys automatically).
4. Disable GitHub Pages in the old separate `gozcugames/privacyPolicy` and `gozcugames/contact` repos (**Settings → Pages → Unpublish / None**) so `gozcugames.github.io` serves `/privacyPolicy/` and `/contact/` cleanly at the exact same URLs.
