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

## Contact form (email to Gmail)
`api/contact.js` sends form submissions through Resend. Set these in Vercel
(Project -> Settings -> Environment Variables), then redeploy:

- `RESEND_API_KEY` - from resend.com -> API Keys
- `CONTACT_TO_EMAIL` - `elalamia.etac@gmail.com`
