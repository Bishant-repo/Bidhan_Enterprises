# BIDHAN ENTERPRISE — Corporate Website

Responsive, static-first, Cloudflare Pages–ready business website for **BIDHAN ENTERPRISE**, specializing in water treatment systems, FRP fiber vessel installation and maintenance, plumbing, bulk hardware fitting, solar water heaters, and kitchen chimney appliances.

---

## Project Structure

```text
.
├── index.html                  # Home page
├── about.html                  # About Us page
├── services.html               # Detailed Services page (5 core service sections)
├── projects.html               # Filterable Projects & Reference Gallery + Lightbox
├── contact.html                # Contact & Quote Enquiry page
├── robots.txt                  # Search engine directives
├── sitemap.xml                 # XML sitemap
├── _headers                    # Cloudflare Pages security & caching headers
├── functions/
│   └── api/
│       └── enquiry.js          # Cloudflare Pages Function for server-side form handling
└── assets/
    ├── css/
    │   └── styles.css          # Brand design system & responsive styles
    ├── js/
    │   ├── site-config.js      # SINGLE central configuration file (phone, WhatsApp, address, map, form)
    │   ├── projects-data.js    # Gallery catalog (swap in real company project photos here)
    │   └── main.js             # Navigation, config hydration, gallery lightbox, form validation
    └── images/
        ├── bidhan-logo.png / .webp         # Official BIDHAN ENTERPRISE logo (unmodified)
        ├── bidhan-logo-banner.png / .webp  # Official BIDHAN ENTERPRISE full brand banner
        └── photos/                         # Optimized WebP stock reference photography (Pexels & Wikimedia Commons)
```

---

## Before Going Live (Required Updates)

### 1. Update Verified Contact Details (Single File)

Edit `assets/js/site-config.js`:

- Set `contact.isPlaceholder` to `false`.
- Replace `phoneDisplay`, `phoneHref`, `whatsappNumber`, `whatsappDisplay`, `email`, `addressLine1`, `addressLine2`, and `businessHours` with verified company details.
- Paste your verified Google Maps embed `src` URL into `contact.googleMapsEmbedUrl`.
- Add verified social media URLs under `social`.
- Update `siteUrl` with your live domain.

### 2. Update Production Domain in SEO Files

Replace `https://bidhanenterprise.example.com` with your verified domain in:
- `index.html`, `about.html`, `services.html`, `projects.html`, `contact.html` (canonical URLs, Open Graph URLs, JSON-LD)
- `sitemap.xml`
- `robots.txt`

### 3. Add Genuine BIDHAN ENTERPRISE Project Photographs

All current gallery images are genuine stock photographs (from Pexels and Wikimedia Commons) clearly labeled **Illustrative Reference** so they are never misrepresented as completed company projects.

To add real project photographs:
1. Convert photos to optimized WebP (e.g., `cwebp -q 82 photo.jpg -o assets/images/projects/my-project.webp`).
2. Add entries to `window.BIDHAN_PROJECTS` in `assets/js/projects-data.js` with:
   ```js
   isIllustrativeReference: false,
   sourceLabel: "Completed Project"
   ```
3. Remove illustrative stock entries once you have real photography for each category.

### 4. Configure the Contact Form Backend (Cloudflare Pages Functions)

By default, `enquiryForm.enabled` in `assets/js/site-config.js` is `false`. In this state, the contact form performs full validation and honestly informs visitors that online email delivery is not configured yet—providing a one-click prefilled **WhatsApp** submission button instead of pretending an email was sent.

To enable direct email submissions on Cloudflare Pages:
1. Deploy this repository to **Cloudflare Pages** (it automatically detects `functions/api/enquiry.js`).
2. In the Cloudflare Pages Dashboard -> **Settings -> Environment variables**, configure:
   - `RESEND_API_KEY` (Secret) — API key from Resend (or update `functions/api/enquiry.js` for your preferred SMTP/email API).
   - `ENQUIRY_TO_EMAIL` (Text) — Verified BIDHAN ENTERPRISE inbox email.
   - `ENQUIRY_FROM_EMAIL` (Text) — Verified sender address on your domain.
   - *(Optional)* `TURNSTILE_SECRET_KEY` (Secret) — For Cloudflare Turnstile verification.
3. Set `enquiryForm.enabled: true` in `assets/js/site-config.js` and redeploy.

---

## Deploying to Cloudflare Pages

1. Push this repository to GitHub.
2. In **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**, select the `Bidhan_Enterprises` repository.
3. Build settings:
   - **Framework preset**: None
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/`
4. Click **Save and Deploy**. Cloudflare automatically serves HTTPS, applies `_headers` security headers, and binds `functions/api/enquiry.js` at `/api/enquiry`.

---

## Local Preview

Run any static HTTP server from the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
