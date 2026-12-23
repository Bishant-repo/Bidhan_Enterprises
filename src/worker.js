/**
 * Cloudflare Worker Entrypoint — BIDHAN ENTERPRISE
 * -------------------------------------------------------------------------
 * Serves static assets from `./public` (handled directly at the edge for
 * matching static files) and processes `POST /api/enquiry` server-side.
 *
 * Required Cloudflare Worker Secrets / Variables (Settings -> Variables and Secrets):
 *   - RESEND_API_KEY       (secret): API key from https://resend.com (or adapt for your mail provider)
 *   - ENQUIRY_TO_EMAIL     (var):    Verified destination email for BIDHAN ENTERPRISE
 *   - ENQUIRY_FROM_EMAIL   (var):    Verified sender address (e.g., enquiries@yourdomain.com)
 *
 * Optional Anti-Spam Secret:
 *   - TURNSTILE_SECRET_KEY (secret): Cloudflare Turnstile secret key if enabled
 */

function sanitizeText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

async function handleEnquiryPost(request, env) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > 16384) {
    return jsonResponse({ error: "Request payload too large." }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch (_err) {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  // Honeypot spam trap
  if (body.company_website && String(body.company_website).trim() !== "") {
    return jsonResponse({ message: "Enquiry received." }, 200);
  }

  const fullName = sanitizeText(body.fullName, 120);
  const phone = sanitizeText(body.phone, 32);
  const email = sanitizeText(body.email, 160);
  const service = sanitizeText(body.service, 120);
  const location = sanitizeText(body.location, 160);
  const details = sanitizeText(body.details, 2000);

  if (fullName.length < 2) {
    return jsonResponse({ error: "Please provide your full name." }, 400);
  }

  const phoneDigits = phone.replace(/[^\d+]/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 18) {
    return jsonResponse({ error: "Please provide a valid phone number." }, 400);
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: "Please provide a valid email address." }, 400);
  }

  if (!service) {
    return jsonResponse({ error: "Please specify the service required." }, 400);
  }

  if (location.length < 2) {
    return jsonResponse({ error: "Please provide your site location." }, 400);
  }

  if (details.length < 10) {
    return jsonResponse(
      { error: "Please provide a brief description of your requirements." },
      400
    );
  }

  // Optional Cloudflare Turnstile verification
  if (env.TURNSTILE_SECRET_KEY) {
    const token = sanitizeText(body.turnstileToken, 2048);
    if (!token) {
      return jsonResponse({ error: "Spam verification failed. Please retry." }, 400);
    }
    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: token,
          remoteip: request.headers.get("CF-Connecting-IP") || ""
        })
      }
    );
    const verifyData = await verifyRes.json();
    if (!verifyData.success) {
      return jsonResponse({ error: "Spam verification failed. Please retry." }, 400);
    }
  }

  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO_EMAIL || !env.ENQUIRY_FROM_EMAIL) {
    return jsonResponse(
      {
        error:
          "Email delivery is not configured on the server yet. Please contact BIDHAN ENTERPRISE directly via phone or WhatsApp."
      },
      503
    );
  }

  const subject = `New Website Enquiry: ${service} — ${fullName}`;
  const htmlBody = `
    <h2>New Customer Enquiry — BIDHAN ENTERPRISE</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;">
      <tr><td><strong>Full Name</strong></td><td>${escapeHtml(fullName)}</td></tr>
      <tr><td><strong>Phone Number</strong></td><td>${escapeHtml(phone)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(email || "Not provided")}</td></tr>
      <tr><td><strong>Service Required</strong></td><td>${escapeHtml(service)}</td></tr>
      <tr><td><strong>Location</strong></td><td>${escapeHtml(location)}</td></tr>
      <tr><td><strong>Requirements</strong></td><td>${escapeHtml(details).replace(/\n/g, "<br/>")}</td></tr>
    </table>
  `;

  const mailRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM_EMAIL,
      to: [env.ENQUIRY_TO_EMAIL],
      reply_to: email || undefined,
      subject,
      html: htmlBody
    })
  });

  if (!mailRes.ok) {
    return jsonResponse(
      {
        error:
          "Unable to deliver your enquiry right now. Please contact BIDHAN ENTERPRISE directly via phone or WhatsApp."
      },
      502
    );
  }

  return jsonResponse({
    message:
      "Thank you. Your enquiry has been sent to BIDHAN ENTERPRISE. Our team will follow up shortly."
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/enquiry") {
      if (request.method === "POST") {
        return handleEnquiryPost(request, env);
      }
      return jsonResponse({ error: "Method not allowed." }, 405);
    }

    // Fall back to static assets binding for any non-API request
    return env.ASSETS.fetch(request);
  }
};
