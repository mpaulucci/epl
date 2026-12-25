# Estudio Paulucci Lahusen - New Web

Static site for the modernized EPL website. Built as plain HTML + a prebuilt
Tailwind file (`assets/tailwind.css`) and a shared CSS layer in `assets/site.css`.

## Structure
- `index.html` home
- `el-estudio.html`
- `servicios.html`
- `iniciando-negocios.html`
- `contacto.html`
- `assets/site.css` global styles (tokens, nav, cards, animations)
- `assets/tailwind.css` generated Tailwind utilities, do not edit by hand
- `assets/tailwind.src.css` and `tailwind.config.js` source for the generated file
- `assets/logo.png` original logo

## How to work on the site (for agents)
- Keep it static: no build step other than the Tailwind CSS rebuild below, no JS
  unless requested.
- Reuse design tokens in `assets/site.css` (`--sand`, `--ink`, `--jade`, `--copper`).
- Nav uses direct links; no JS.
- Use Tailwind utility classes for layout and spacing. Prefer consistent spacing
  around sections (look for `py-16`, `pb-16`, `mt-10`).
- Keep all text in Spanish (Argentina). Avoid new stock imagery unless asked.

## Rebuilding the CSS
After changing Tailwind classes in any HTML file, or editing `tailwind.config.js`,
run this from the repo root (needs Node) and commit the result:

```sh
npx tailwindcss@3.4.17 -i assets/tailwind.src.css -o assets/tailwind.css --minify
```

Keep `assets/tailwind.css` linked after `assets/site.css`, so utilities such as
`hidden` override the shared styles.

## Local preview
Open any HTML file directly in the browser. Text edits need no rebuild.

## Deploy (GitHub Pages)
Repo root is the site root. Pages setting should point to `main / (root)`.

## Hosting note (for agents)
Site is hosted on GitHub Pages.
