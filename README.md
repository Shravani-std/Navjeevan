# Navjeevan Dairy Farm   Website

A multi-page React + TypeScript website for **Navjeevan Dairy Farm**, built with Vite,
Tailwind CSS v4, and React Router. Designed around the client wireframe spec and real
company content (founded 2002, Takwade plant, 50,000+ farmer network).

## Pages included now

1. **Home**   hero, about overview, product categories, quality/process strip, "Navjeevan
   Experience" stats, reviews, contact CTA.
2. **About Us**   company introduction, vision & mission, journey timeline, founder, awards
   placeholder.
3. **Our Products**   filterable product grid (Milk, Ghee, Curd & Shrikhand, Buttermilk,
   Paneer, Other).
4. **Quality & Certifications**   farm-to-table process, lab testing, certifications, food
   safety standards.
5. **Gallery**   category tabs (Plant / Farmer Activities / Events / Products) with
   placeholder tiles, ready for real photography.
6. **Contact Us**   address, phone, email, embedded Google Map, working enquiry form (static  
   see "Connecting the contact form" below).

Routing is set up with `react-router-dom` (`HashRouter`, so it works on any static host
without server rewrite rules), so adding new pages later is just a new file in `src/pages`
plus one line in `src/App.tsx`.

## Tech stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** (CSS-first config via `@theme` in `src/index.css`   no `tailwind.config.js` needed)
- **react-router-dom** for client-side routing
- **lucide-react** for icons
- Fonts: **Fraunces** (display/headings) + **Inter** (body) + **Noto Sans Devanagari** (Marathi text), loaded from Google Fonts

## Design tokens

All colors, fonts, and easing curves live in `src/index.css` under `@theme`:

| Token | Value | Use |
|---|---|---|
| `--color-royal` | `#1a365d` | Primary brand blue (client spec) |
| `--color-ghee` | `#d4a017` | Accent gold (ghee/richness) |
| `--color-leaf` | `#2f855a` | Supporting green (client spec) |
| `--color-cream` | `#fdf8ef` | Page background |
| `--color-terracotta` | `#c2542d` | Reserved warm accent |

Change any of these in one place to re-theme the whole site.

## Getting started

```bash
npm install
npm run dev       # starts local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

A pre-built `dist/` folder is included in this zip so you can deploy immediately without
running a build step, if you prefer.

## Deploying

`dist/` is a fully static site   drag-and-drop it onto **Netlify**, **Vercel**, **GitHub
Pages**, **Cloudflare Pages**, or any standard web host / cPanel `public_html` folder.
Because the app uses `HashRouter`, no special server rewrite rules are needed for the
multi-page navigation to work.

If you'd rather use clean URLs without the `#`, switch `HashRouter` to `BrowserRouter` in
`src/main.tsx` and add a rewrite-all-to-`index.html` rule on your host (most platforms call
this an "SPA fallback" or "rewrite rule").

## Connecting the contact form

The enquiry form on the Contact page currently just shows a success message   it isn't wired
to a backend yet. To make it actually send enquiries, either:

- Point it at a form service like **Formspree**, **Web3Forms**, or **EmailJS** (no backend
  needed), or
- Add your own API endpoint and call it from `handleSubmit` in `src/pages/Contact.tsx`.

## Planned pages (structure ready, not yet built)

The brief also listed sections numbered 7/8/11 in a larger future site (Quality, Gallery,
Contact   already built above) alongside other planned areas. The codebase is structured so
new top-level pages drop in cleanly:

1. Create `src/pages/NewPage.tsx`
2. Add a `<Route path="/new-page" element={<NewPage />} />` in `src/App.tsx`
3. Add a nav entry in `src/components/Header.tsx`'s `NAV_LINKS` array

## Content source

Company facts (founding date, founder, plant capacity, address, products) are sourced from
the provided Navjeevan Dairy Farm "About" document. Layout and copy structure follow the
provided wireframe PDF, adapted into a cohesive bilingual (English + Marathi accents) visual
identity.
