# BIDHAN ENTERPRISE — Corporate Website

Responsive, static-first business website for **BIDHAN ENTERPRISE**, configured for **Cloudflare Workers with Static Assets** (`npx wrangler deploy`) as well as standard static hosting.

---

## Project Structure

```text
.
├── wrangler.jsonc              # Cloudflare Workers + Static Assets configuration
├── src/
│   └── worker.js               # Cloudflare Worker API handler for POST /api/enquiry
└── public/                     # Static website root served at edge
    ├── index.html              # Home page
    ├── about.html              # About Us page
    ├── services.html           # Detailed Services page (5 core service sections)
    ├── projects.html           # Filterable Projects & Reference Gallery + Lightbox
    ├── contact.html            # Contact & Quote Enquiry page
    ├── robots.txt              # Search engine directives
    ├── sitemap.xml             # XML sitemap
    ├── _headers                # Security & caching headers for static assets
    └── assets/
        ├── css/
        │   └── styles.css      # Brand design system & responsive styles
        ├── js/
        │   ├── site-config.js  # SINGLE central configuration file (phone, WhatsApp, address, map, form)
        │   ├── projects-data.js# Gallery catalog (swap in real company project photos here)
        │   └── main.js         # Navigation, config hydration, gallery lightbox, form validation
        └── images/
            ├── bidhan-logo.png / .webp         # Official BIDHAN ENTERPRISE logo (unmodified)
            ├── bidhan-logo-banner.png / .webp  # Official BIDHAN ENTERPRISE full brand banner
            └── photos/                         # Optimized WebP stock reference photography (Pexels & Wikimedia Commons)
```

---

## Before Going Live (Required Updates)

### 1. Update Verified Contact Details (Single File)

Edit `public/assets/js/site-config.js`:

- Set `contact.isPlaceholder` to `false`.
- Replace `phoneDisplay`, `phoneHref`, `whatsappNumber`, `whatsappDisplay`, `email`, `addressLine1`, `addressLine2`, and `businessHours` with verified company details.
- Paste your verified Google Maps embed `src` URL into `contact.googleMapsEmbedUrl`.
- Add verified social media URLs under `social`.
- Update `siteUrl` with your live domain.

### 2. Update Production Domain in SEO Files

Replace `https://bidhanenterprise.example.com` with your verified domain in:
- `public/index.html`, `public/about.html`, `public/services.html`, `public/projects.html`, `public/contact.html` (canonical URLs, Open Graph URLs, JSON-LD)
- `public/sitemap.xml`
- `public/robots.txt`

### 3. Add Genuine BIDHAN ENTERPRISE Project Photographs

All current gallery images are genuine stock photographs (from Pexels and Wikimedia Commons) clearly labeled **Illustrative Reference** so they are never misrepresented as completed company projects.

To add real project photographs:
1. Convert photos to optimized WebP (e.g., `cwebp -q 82 photo.jpg -o public/assets/images/projects/my-project.webp`).
2. Add entries to `window.BIDHAN_PROJECTS` in `public/assets/js/projects-data.js` with:
   ```js
   isIllustrativeReference: false,
   sourceLabel: "Completed Project"
   ```
3. Remove illustrative stock entries once you have real photography for each category.

### 4. Configure the Contact Form Backend (Cloudflare Workers)

By default, `enquiryForm.enabled` in `public/assets/js/site-config.js` is `false`. In this state, the contact form performs full validation and honestly informs visitors that online email delivery is not configured yet—providing a one-click prefilled **WhatsApp** submission button instead of pretending an email was sent.

To enable direct email submissions on Cloudflare Workers:
1. In the Cloudflare Dashboard -> your Worker -> **Settings -> Variables and Secrets**, configure:
   - `RESEND_API_KEY` (Secret) — API key from Resend (or adapt `src/worker.js` for your preferred email API).
   - `ENQUIRY_TO_EMAIL` (Text) — Verified BIDHAN ENTERPRISE inbox email.
   - `ENQUIRY_FROM_EMAIL` (Text) — Verified sender address on your domain.
   - *(Optional)* `TURNSTILE_SECRET_KEY` (Secret) — For Cloudflare Turnstile verification.
2. Set `enquiryForm.enabled: true` in `public/assets/js/site-config.js` and push to redeploy.

---

## Deploying on Cloudflare Workers (Git Integration)

1. Connect the `Bidhan_Enterprises` repository in **Cloudflare Dashboard -> Compute (Workers) -> Workers & Pages -> Create**.
2. Build settings:
   - **Production branch**: `main`
   - **Build command**: *(leave empty)*
   - **Deploy command**: `npx wrangler deploy`
3. Make sure `"name"` in `wrangler.jsonc` matches your Worker name in Cloudflare Dashboard (currently `"bidhan-enterprises"`).

---

## Local Preview

Run any static HTTP server from `public/`:

```bash
python3 -m http.server 8080 --directory public
```

Or preview both static assets and `/api/enquiry` locally with Wrangler:

```bash
npx wrangler dev
```
