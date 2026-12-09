# ETAC Website

Static Arabic (RTL) company site, ready for Vercel.

## Structure
- `public/index.html` – page markup
- `public/css/style.css` – styles
- `public/js/main.js` – header, mobile menu, scroll-spy, contact form
- `vercel.json` – output directory, security + cache headers

## Deploy
**CLI**
```bash
npm i -g vercel
cd etac-site
vercel          # preview
vercel --prod   # production
```
**Git**: push to GitHub, then Import Project at vercel.com/new. No build command is needed; Framework Preset: "Other".

## Note
The contact form currently only shows a thank-you message (same as the original) and does not send data anywhere.
