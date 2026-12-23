/**
 * BIDHAN ENTERPRISE — Central Site Configuration
 * -------------------------------------------------------------------------
 * Update contact details, WhatsApp number, map embed URL, social links, and
 * backend form settings in this single file before going live.
 *
 * IMPORTANT: Values marked with `isPlaceholder: true` are editable
 * placeholders and are explicitly labeled on the website so no unverified
 * information is presented as confirmed company data.
 */
window.BIDHAN_CONFIG = Object.freeze({
  companyName: "BIDHAN ENTERPRISE",
  tagline: "Water Treatment, Plumbing, Hardware, Solar & Kitchen Technical Solutions",
  siteUrl: "https://bidhanenterprise.example.com", // Replace with production domain

  logo: {
    // Official provided BIDHAN ENTERPRISE brand logo (unmodified)
    primary: "assets/images/bidhan-logo.webp",
    light: "assets/images/bidhan-logo.webp",
    banner: "assets/images/bidhan-logo-banner.webp",
    alt: "BIDHAN ENTERPRISE Official Logo"
  },

  contact: {
    // Set isPlaceholder to false once verified company details are entered below.
    isPlaceholder: true,
    phoneDisplay: "+977-9800-000000",
    phoneHref: "+9779800000000",
    // WhatsApp number in international format without "+", spaces, or dashes
    whatsappNumber: "9779800000000",
    whatsappDisplay: "+977-9800-000000",
    whatsappDefaultMessage:
      "Hello BIDHAN ENTERPRISE, I would like to enquire about your installation and technical services.",
    email: "info@bidhanenterprise.example.com",
    addressLine1: "Business Address To Be Updated",
    addressLine2: "Service Area & City — Editable Placeholder",
    businessHours: [
      { days: "Sunday – Friday", hours: "9:00 AM – 6:00 PM (Editable Placeholder)" },
      { days: "Saturday", hours: "By Appointment / Emergency Support (Editable Placeholder)" }
    ],
    // Paste a verified Google Maps embed iframe src URL here when available
    googleMapsEmbedUrl: "",
    googleMapsDirectionUrl: ""
  },

  social: {
    // Leave empty strings to hide or show placeholder state cleanly
    facebook: "",
    instagram: "",
    linkedin: ""
  },

  enquiryForm: {
    /**
     * Set `enabled: true` after configuring Cloudflare Worker runtime
     * variables/secrets (`src/worker.js`) in the Cloudflare dashboard
     * (RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, and optional TURNSTILE_SECRET_KEY).
     *
     * When `enabled` is false, the contact form performs full client-side
     * validation and honestly informs visitors that email backend delivery is
     * not yet configured, offering a prefilled WhatsApp submission fallback.
     */
    enabled: false,
    endpoint: "/api/enquiry"
  },

  services: [
    {
      id: "water-treatment",
      label: "Water Treatment Plant & FRP Vessels"
    },
    {
      id: "plumbing",
      label: "Plumbing & Water Systems"
    },
    {
      id: "hardware",
      label: "Bulk Hardware Fitting & Installation"
    },
    {
      id: "solar-water-heater",
      label: "Solar Water Heater Solutions"
    },
    {
      id: "chimney-kitchen",
      label: "Chimney & Kitchen Appliances"
    },
    {
      id: "maintenance-general",
      label: "Maintenance, Cleaning & Inspection"
    }
  ]
});
