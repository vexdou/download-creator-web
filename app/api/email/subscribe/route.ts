import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const SMTP_HOST = "mail.spacemail.com";
const SMTP_PORT = 465;
const SMTP_USER = process.env.SPACEMAIL_USER || "costumer@vexdou.space";
const SMTP_PASSWORD = process.env.SPACEMAIL_PASSWORD || "";
const WEBSITE = "https://vexdou.space";
const TELEGRAM = "https://t.me/Vexdou";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildHtmlEmail(recipient: string) {
  const safeRecipient = escapeHtml(recipient);
  const year = new Date().getFullYear();

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>VEXDOU — Welcome</title>
</head>
<body style="margin:0;padding:0;background:#08090c;font-family:Arial,Helvetica,sans-serif;color:#171717;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#08090c;">
<tr>
<td align="center" style="padding:28px 12px;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;background:#ffffff;border-radius:26px;overflow:hidden;">

<!-- TOP BRAND -->
<tr>
<td style="padding:28px 32px;background:#ffffff;border-bottom:1px solid #eeeeee;">
<table width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td>
<div style="font-size:20px;font-weight:900;letter-spacing:2px;color:#111111;">VEXDOU</div>
<div style="font-size:10px;letter-spacing:1.5px;color:#999999;margin-top:4px;">DIGITAL CREATOR</div>
</td>
<td align="right">
<div style="font-size:11px;color:#888888;">vexdou.space</div>
</td>
</tr>
</table>
</td>
</tr>

<!-- HERO -->
<tr>
<td style="padding:48px 34px 42px;background:#111111;color:#ffffff;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center">

<div style="width:86px;height:86px;line-height:86px;margin:0 auto;border-radius:50%;background:#ffffff;color:#111111;font-size:34px;font-weight:900;letter-spacing:-2px;">VX</div>

<div style="font-size:42px;line-height:1;font-weight:900;letter-spacing:-2px;margin-top:24px;">VEXDOU</div>

<div style="font-size:14px;color:#a3a3a3;line-height:1.6;margin-top:12px;">Building ideas into digital experiences.</div>

<div style="margin-top:25px;">
<a href="${WEBSITE}" style="display:inline-block;background:#ffffff;color:#111111;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:12px;font-weight:800;">VISIT WEBSITE →</a>
</div>

</td>
</tr>
</table>

</td>
</tr>

<!-- GREETING -->
<tr>
<td style="padding:40px 34px 8px;">

<div style="font-size:11px;font-weight:900;letter-spacing:2px;color:#999999;">WELCOME</div>

<div style="font-size:29px;line-height:1.2;font-weight:800;letter-spacing:-.8px;color:#111111;margin-top:10px;">Hello 👋</div>

<div style="font-size:15px;line-height:1.85;color:#666666;margin-top:15px;">
Thank you for connecting with <strong style="color:#111111;">VEXDOU</strong>.
This is a personal introduction to the person and projects behind <strong style="color:#111111;">vexdou.space</strong>.
</div>

</td>
</tr>

<!-- ABOUT -->
<tr>
<td style="padding:28px 34px 10px;">

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f7f7f7;border-radius:18px;">
<tr>
<td style="padding:25px;">

<div style="font-size:11px;font-weight:900;letter-spacing:1.8px;color:#999999;">ABOUT VEXDOU</div>

<div style="font-size:21px;font-weight:800;color:#171717;margin-top:9px;">Technology. Creativity. Building.</div>

<div style="font-size:13px;line-height:1.8;color:#666666;margin-top:10px;">
VEXDOU is a technology-focused creator interested in web development, Telegram bots, automation, AI, APIs and modern digital products.
</div>

</td>
</tr>
</table>

</td>
</tr>

<!-- PROJECTS -->
<tr>
<td style="padding:32px 34px 8px;">

<div style="font-size:11px;font-weight:900;letter-spacing:2px;color:#999999;">WHAT I BUILD</div>

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">

<tr>
<td width="50%" valign="top" style="padding:0 6px 10px 0;">
<div style="border:1px solid #e9e9e9;border-radius:15px;padding:19px;min-height:108px;">
<div style="font-size:21px;">🤖</div>
<div style="font-size:15px;font-weight:800;margin-top:9px;color:#171717;">Telegram Bots</div>
<div style="font-size:11px;line-height:1.6;color:#777777;margin-top:5px;">Automation and useful Telegram tools.</div>
</div>
</td>
<td width="50%" valign="top" style="padding:0 0 10px 6px;">
<div style="border:1px solid #e9e9e9;border-radius:15px;padding:19px;min-height:108px;">
<div style="font-size:21px;">🌐</div>
<div style="font-size:15px;font-weight:800;margin-top:9px;color:#171717;">Web Projects</div>
<div style="font-size:11px;line-height:1.6;color:#777777;margin-top:5px;">Modern websites and digital platforms.</div>
</div>
</td>
</tr>

<tr>
<td width="50%" valign="top" style="padding:0 6px 0 0;">
<div style="border:1px solid #e9e9e9;border-radius:15px;padding:19px;min-height:108px;">
<div style="font-size:21px;">⚡</div>
<div style="font-size:15px;font-weight:800;margin-top:9px;color:#171717;">Automation</div>
<div style="font-size:11px;line-height:1.6;color:#777777;margin-top:5px;">Making repetitive digital tasks simpler.</div>
</div>
</td>
<td width="50%" valign="top" style="padding:0 0 0 6px;">
<div style="border:1px solid #e9e9e9;border-radius:15px;padding:19px;min-height:108px;">
<div style="font-size:21px;">✦</div>
<div style="font-size:15px;font-weight:800;margin-top:9px;color:#171717;">AI & APIs</div>
<div style="font-size:11px;line-height:1.6;color:#777777;margin-top:5px;">Exploring new technology and smarter tools.</div>
</div>
</td>
</tr>

</table>
</td>
</tr>

<!-- VISION -->
<tr>
<td style="padding:34px 34px 10px;">

<div style="border-left:3px solid #111111;padding:4px 0 4px 20px;">
<div style="font-size:24px;line-height:1.4;font-weight:800;letter-spacing:-.5px;color:#171717;">“Turn an idea into something real.”</div>
<div style="font-size:11px;color:#999999;margin-top:9px;letter-spacing:1px;">THE VEXDOU VISION</div>
</div>

</td>
</tr>

<!-- CTA -->
<tr>
<td style="padding:38px 34px;">

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#111111;border-radius:19px;">
<tr>
<td align="center" style="padding:31px 20px;">

<div style="font-size:21px;font-weight:800;color:#ffffff;">Explore VEXDOU</div>
<div style="font-size:12px;color:#999999;margin-top:8px;">Projects, ideas and digital experiences.</div>

<div style="margin-top:20px;">
<a href="${WEBSITE}" style="display:inline-block;background:#ffffff;color:#111111;text-decoration:none;padding:13px 23px;border-radius:10px;font-size:12px;font-weight:800;">vexdou.space</a>
</div>

</td>
</tr>
</table>

</td>
</tr>

<!-- SOCIAL -->
<tr>
<td align="center" style="padding:0 30px 38px;">

<div style="font-size:10px;font-weight:900;letter-spacing:2px;color:#aaaaaa;">CONNECT</div>

<div style="margin-top:13px;">
<a href="${WEBSITE}" style="font-size:12px;font-weight:700;color:#171717;text-decoration:none;">Website</a>
<span style="color:#cccccc;padding:0 12px;">•</span>
<a href="${TELEGRAM}" style="font-size:12px;font-weight:700;color:#171717;text-decoration:none;">Telegram</a>
</div>

</td>
</tr>

<!-- FOOTER -->
<tr>
<td align="center" style="padding:27px 20px;background:#f7f7f7;border-top:1px solid #eeeeee;">

<div style="font-size:14px;font-weight:900;letter-spacing:2px;color:#171717;">VEXDOU</div>
<div style="font-size:10px;color:#999999;margin-top:6px;">vexdou.space</div>
<div style="font-size:10px;color:#b0b0b0;margin-top:13px;">Sent to ${safeRecipient}</div>
<div style="font-size:10px;color:#b0b0b0;margin-top:5px;">© ${year} VEXDOU. All rights reserved.</div>

</td>
</tr>

</table>
</td>
</tr>
</table>

</body>
</html>`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const website = typeof body?.website === "string" ? body.website.trim() : "";

    if (website) {
      return NextResponse.json({ ok: true, message: "Thanks." });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
    }

    if (!SMTP_PASSWORD) {
      console.error("SPACEMAIL_PASSWORD is not configured.");
      return NextResponse.json({ ok: false, message: "Email service is not configured yet." }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: true,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASSWORD,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
    });

    await transporter.sendMail({
      from: `VEXDOU <${SMTP_USER}>`,
      to: email,
      replyTo: SMTP_USER,
      subject: "Welcome to VEXDOU ✦ Digital Creator",
      text: `Hello,\n\nThank you for connecting with VEXDOU.\n\nVEXDOU is a technology-focused creator interested in web development, Telegram bots, automation, AI, APIs and modern digital products.\n\nVisit: ${WEBSITE}\nTelegram: ${TELEGRAM}\n\n© ${year} VEXDOU.`,
      html: buildHtmlEmail(email),
    });

    return NextResponse.json({ ok: true, message: "Your Vexdou email has been sent. Check your inbox." });
  } catch (error) {
    console.error("Vexdou email error:", error);
    return NextResponse.json({ ok: false, message: "We could not send the email right now. Please try again later." }, { status: 500 });
  }
}
