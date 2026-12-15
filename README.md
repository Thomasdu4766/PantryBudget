# PantryBudget — Budget Meal Planner

A free, self-contained Progressive Web App for generating weekly dinner plans and shopping lists based on your budget. Includes favorites, custom recipes, and pantry mode.

**Original content. No affiliation with any other meal planning service.**

## Features
- Weekly budget + servings planner
- Dietary filters and avoid-ingredients
- Pantry mode (mark staples you already have)
- 30+ original recipes
- **Favorites** — star meals; they are preferred in future plans
- **Custom recipes** — add your own (stored only on device)
- Interactive shopping list with checkboxes
- Budget progress bar
- Save plans locally
- Installable PWA + offline support
- Privacy policy included

## Important disclaimers
- Educational tool only. Costs, macros, and recipes are approximate.
- Not medical or nutritional advice.
- Always verify ingredients, allergens, and prices yourself.
- You are responsible for food safety.

## How to use
1. Open `index.html` in a browser, or serve the folder with any static server.
2. Once hosted, users can Add to Home Screen.

## Hosting (required for Google Play TWA)
This must be served over **HTTPS**. Recommended free hosts:
- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages

## Google Play Trusted Web Activity (TWA) preparation

This folder is ready for wrapping as a TWA so it can be published on Google Play.

### Steps
1. Host the entire folder (including `.well-known/`) on HTTPS.
2. Edit `.well-known/assetlinks.json`:
   - Replace `package_name` with your chosen Android package (e.g. `com.yourname.pantrybudget`).
   - Replace the SHA256 fingerprint with the one from your app signing key.
3. Use **PWABuilder** (pwabuilder.com) or **Bubblewrap** to generate the Android project:
   - Enter your hosted URL.
   - It will create a TWA that loads your site in a full-screen Chrome Custom Tab.
4. Build the AAB and upload to Google Play Console.
5. You will also need:
   - Privacy policy URL (already included at `/privacy.html`)
   - Store listing assets (screenshots, feature graphic)
   - Content rating questionnaire
   - Developer account ($25 one-time)

### Notes
- All user data (plans, favorites, custom recipes) stays in the browser’s localStorage.
- No backend required.
- Service worker provides offline support after first visit.

## License
MIT — free to use, modify, and host.
