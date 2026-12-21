function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function buildEmailHtml({ name, email, subject, message, receivedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0; padding:0; background-color:#F8F3F0; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#0B1A33;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F3F0; padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#FFFFFF; border:1px solid #DDE6F5; border-radius:16px; overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="background-color:#014ABA; padding:24px 32px;">
                <p style="margin:0 0 4px; font-size:11px; letter-spacing:1.4px; text-transform:uppercase; color:#DCE7FA; font-weight:600;">
                  Portfolio Contact Form
                </p>
                <h1 style="margin:0; font-size:22px; line-height:1.3; color:#FFFFFF; font-weight:700;">
                  New message from ${safeName}
                </h1>
                <p style="margin:6px 0 0; font-size:12px; color:#DCE7FA;">
                  Received ${escapeHtml(receivedAt)}
                </p>
              </td>
            </tr>

            <!-- Sender Details -->
            <tr>
              <td style="padding:24px 32px 0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F3F0; border:1px solid #E6EBF5; border-radius:12px; padding:16px 20px;">
                  <tr>
                    <td style="padding:4px 0; font-size:12px; color:#4D5E7A; width:84px; vertical-align:top; text-transform:uppercase; letter-spacing:0.6px; font-weight:600;">
                      From
                    </td>
                    <td style="padding:4px 0; font-size:14px; color:#0B1A33; font-weight:600;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:4px 0; font-size:12px; color:#4D5E7A; vertical-align:top; text-transform:uppercase; letter-spacing:0.6px; font-weight:600;">
                      Email
                    </td>
                    <td style="padding:4px 0; font-size:14px;">
                      <a href="mailto:${safeEmail}" style="color:#014ABA; text-decoration:none; font-weight:600;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:4px 0; font-size:12px; color:#4D5E7A; vertical-align:top; text-transform:uppercase; letter-spacing:0.6px; font-weight:600;">
                      Subject
                    </td>
                    <td style="padding:4px 0; font-size:14px; color:#0B1A33; font-weight:500;">
                      ${safeSubject}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Body -->
            <tr>
              <td style="padding:24px 32px;">
                <p style="margin:0 0 10px; font-size:11px; letter-spacing:1.2px; text-transform:uppercase; color:#4D5E7A; font-weight:700;">
                  Message
                </p>
                <div style="font-size:15px; line-height:1.7; color:#0B1A33; white-space:pre-wrap; background-color:#FFFFFF; border-left:3px solid #014ABA; padding:4px 0 4px 16px;">${safeMessage}</div>
              </td>
            </tr>

            <!-- Quick Reply CTA -->
            <tr>
              <td style="padding:0 32px 28px;">
                <a href="${replyHref}" style="display:inline-block; background-color:#014ABA; color:#FFFFFF; text-decoration:none; font-size:14px; font-weight:600; padding:12px 24px; border-radius:10px;">
                  Reply to ${safeName} &rarr;
                </a>
                <p style="margin:12px 0 0; font-size:12px; color:#4D5E7A;">
                  Tip: You can also hit <strong>Reply</strong> directly in your email client — Reply-To is set to ${safeEmail}.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#F8F3F0; padding:16px 32px; border-top:1px solid #E6EBF5; font-size:12px; color:#4D5E7A;">
                Sent via your portfolio contact form &middot; Arun Pandey Laudari
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed" }, 405);
      }

      if (!env.RESEND_API_KEY) {
        return jsonResponse({ error: "RESEND_API_KEY is not configured" }, 500);
      }

      let payload;
      try {
        payload = await request.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON payload" }, 400);
      }

      const name = String(payload?.name || "").trim();
      const email = String(payload?.email || "").trim();
      const subject = String(payload?.subject || "").trim();
      const message = String(payload?.message || "").trim();

      if (!name || !email || !subject || !message) {
        return jsonResponse({ error: "All fields are required" }, 400);
      }

      const receivedAt = new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kathmandu",
      }).format(new Date()) + " NPT";

      const rawFrom = env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
      const rawTo = env.CONTACT_TO_EMAIL || "contactwitharunlaudari@gmail.com";
      const fromEmail = String(rawFrom).trim().replace(/^["']|["']$/g, "");
      const toEmail = String(rawTo).trim().replace(/^["']|["']$/g, "");

      const html = buildEmailHtml({ name, email, subject, message, receivedAt });
      const text = [
        `New Portfolio Inquiry`,
        `Received: ${receivedAt}`,
        ``,
        `From: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          html,
          text,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        return jsonResponse({ error: "Failed to send email via Resend", details: errText }, 502);
      }

      const data = await resendRes.json();
      return jsonResponse({ ok: true, id: data.id }, 200);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  },
};
