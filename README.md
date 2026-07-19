# Re Oil Nexus — Corporate Website

Ultra-premium corporate website for **Re Oil Nexus**, a used cooking oil (UCO)
collection and sustainable recycling service serving Pune & PCMC.

Built with React + Vite + Tailwind CSS + React Router + Framer Motion + AOS + GSAP + Lucide Icons.

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Build for Production

```bash
npm run build
npm run preview
```

Output is generated in `dist/`.

## Deploying to GitHub Pages

This project is pre-configured for GitHub Pages.

1. Push this project to a GitHub repository, e.g. `re-oil-nexus`.
2. Update `base` in `vite.config.js` and `homepage` in `package.json` to match
   your repository name, e.g. `/your-repo-name/`.
3. Update the absolute paths in `index.html` (`/re-oil-nexus/...`) and
   `public/manifest.json` (`start_url`) if you rename the repository.
4. Two deployment options:
   - **Automatic (recommended):** the included GitHub Actions workflow
     (`.github/workflows/deploy.yml`) builds and deploys to GitHub Pages on
     every push to `main`. Enable "GitHub Actions" as the Pages source in
     your repository settings.
   - **Manual:** run `npm run deploy` (uses the `gh-pages` package to push
     the `dist/` folder to the `gh-pages` branch).

The app uses `HashRouter`, so client-side routes work correctly on GitHub
Pages without additional server rewrite rules.

## Project Structure

```
src/
  assets/       Logo and static images
  components/   Reusable UI components (Navbar, Footer, cards, etc.)
    home/       Homepage-specific sections
  hooks/        Custom React hooks (dark mode, scroll progress, counters)
  layouts/      Page layout wrappers
  pages/        Route-level page components
  styles/       Global Tailwind/CSS
  utils/        Shared constants and helpers
public/         Static assets served as-is (favicons, robots.txt, sitemap.xml)
```

## Connecting the Forms to a Backend

This is a static site (no server). The Pickup Request and Contact forms
currently simulate submission client-side. To receive real submissions,
connect the `handleSubmit` functions in `src/components/PickupForm.jsx` and
`src/pages/Contact.jsx` to a form backend such as:

- [Formspree](https://formspree.io)
- [EmailJS](https://www.emailjs.com)
- A Google Apps Script / Google Sheets endpoint

## Brand

- Primary Green `#0F7B3F` · Dark Green `#0A4F29` · Accent Gold `#D4AF37`
- Fonts: Poppins (display) + Manrope (body)
- Logo: `src/assets/logo.png` (also used to generate all favicons in `public/`)
