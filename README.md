# ITIS 3135 React Conversion

This project converts the ITIS 3135 pages from static HTML + includes into a React Router SPA.

## Key HTML → React changes

- `class` → `className`
- `for` → `htmlFor`
- included header/footer HTML → reusable React components
- page-to-page `<a href="page.html">` → `<NavLink to="/route">`
- inline hobby page JavaScript → React `useState`
- intro form DOM scripting → React state and event handlers

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

The included `vercel.json` rewrites all routes to `index.html` so React Router works on refresh.

After deploying, replace the placeholder Vercel URL in `src/components/Footer.jsx`.
