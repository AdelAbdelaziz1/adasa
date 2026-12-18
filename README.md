# Adasa

An Arabic-first photography blog, built right-to-left: a home page with a hero, featured and latest article feeds, a category index, a single-article page, an about page and a newsletter section.

**Live demo:** https://adasa-psi-adelabdelaziz1.vercel.app/

**Stack:** React 19, Vite, JavaScript (JSX), Tailwind CSS 4, React Router, Font Awesome.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints, http://localhost:5173 by default. `npm run build` writes a production build to `dist/`.

## Notes

No environment variables are needed. The article content is sample data defined in `src/App.jsx`, and every page is laid out right-to-left (`dir="rtl"`) with the Tajawal font.
