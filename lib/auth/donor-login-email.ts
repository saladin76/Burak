import { SITE_CONFIG, emailLogoFor, siteName } from "../site-config";
import { EMAIL_COLORS, emailButton, emailHeading, emailShell } from "../templates/email-layout";
/** Email-safe inline table layout. Codes and invitation links are never archived. */
export function donorLoginEmail(code: string, locale: string, loginUrl?: string) {
  if (!/^\d{6}$/.test(code)) throw new Error("INVALID_CODE");
  const ar = locale.toLowerCase().split(/[-_]/)[0] === "ar";
  const brand = siteName(ar ? "ar" : "en");
  const c = EMAIL_COLORS;
  const site = SITE_CONFIG.url;
  const logo = emailLogoFor(ar ? "ar" : "en");
  const copy = ar ? {
    subject: `رمز الدخول إلى حسابك — ${brand}`,
    title: `أهلًا بك في ${brand}`,
    intro: "استخدم الرمز التالي للدخول إلى حسابك أو تفعيله لأول مرة.",
    label: "رمز تسجيل الدخول",
    expiry: "صالح لمدة 10 دقائق",
    instruction: "أدخل الرمز في صفحة تسجيل الدخول لإكمال دخولك.",
    security: "لا تشارك هذا الرمز مع أي شخص.",
    ignore: "إذا لم تطلب هذا الرمز، يمكنك تجاهل هذه الرسالة.",
    button: "فتح صفحة الدخول وتفعيل الحساب",
    footer: `${brand} · حساب المتبرع`,
  } : {
    subject: `Your ${brand} sign-in code`,
    title: `Welcome to ${brand}`,
    intro: "Use this code to sign in or activate your donor account for the first time.",
    label: "Your sign-in code",
    expiry: "Valid for 10 minutes",
    instruction: "Enter the code on the sign-in page to continue.",
    security: "Do not share this code with anyone.",
    ignore: "If you did not request this code, you can ignore this email.",
    button: "Open sign in and activate your account",
    footer: `${brand} · Donor account`,
  };
  const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  let invitation = "";
  if (loginUrl) {
    try {
      const target = new URL(loginUrl);
      const configured = new URL(process.env.NEXTAUTH_URL || SITE_CONFIG.url);
      if (target.origin === configured.origin && ["https:", "http:"].includes(target.protocol)) invitation = target.href;
    } catch { /* Never turn an invalid URL into an email action. */ }
  }
  const action = invitation ? `<div style="padding:4px 0 18px;text-align:center">${emailButton(copy.button, escape(invitation))}</div>` : "";
  const body = `<div style="text-align:center">${emailHeading(copy.title)}
<p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:${c.muted}">${copy.intro}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${c.panel}" style="background:${c.panel};border:1px solid ${c.panelLine};border-radius:12px">
<tr><td align="center" style="padding:16px 12px 4px;font-size:13px;color:${c.heading}">${copy.label}</td></tr>
<tr><td align="center" dir="ltr" style="padding:4px 8px 10px;font-family:Consolas,'Courier New',monospace;font-size:38px;font-weight:700;line-height:1.5;letter-spacing:7px;white-space:nowrap;color:${c.action}">${code}</td></tr>
<tr><td align="center" style="padding:0 12px 16px;font-size:13px;color:${c.heading}">${copy.expiry}</td></tr></table>
<p style="margin:20px 0 14px;font-size:14px;line-height:1.9;color:${c.muted};text-align:center">${copy.instruction}</p>
${action}<p style="margin:0;font-size:13px;line-height:1.9;color:${c.action};font-weight:600;text-align:center">${copy.security}</p></div>`;
  const html = emailShell({
    locale: ar ? "ar" : "en",
    title: copy.subject,
    preheader: `${copy.label} · ${copy.expiry}`,
    body,
    note: `${copy.ignore}<br>${copy.footer}`,
    siteUrl: site,
    logoUrl: logo,
  });
  const text = [copy.subject, copy.intro, copy.label + ": " + code, copy.expiry, copy.instruction, copy.security, invitation, copy.ignore].filter(Boolean).join("\n\n");
  return { subject: copy.subject, html, text };
}
