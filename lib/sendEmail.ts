// lib/sendEmail.ts
// Sends contact-form emails via Nodemailer (SMTP) on the server side.
// Set the environment variables below in your .env.local file.
//
// Required .env.local variables:
//   SMTP_HOST       – e.g. smtp.gmail.com
//   SMTP_PORT       – e.g. 587
//   SMTP_USER       – your sending email address
//   SMTP_PASS       – app password / SMTP password
//   CONTACT_TO      – recipient address (your inbox)

import nodemailer from "nodemailer";

export interface EmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendEmail(payload: EmailPayload): Promise<void> {
  const { name, email, subject, message } = payload;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465, // true for port 465
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"${name}" <${process.env.SMTP_USER}>`,
    replyTo: email,
    to: process.env.CONTACT_TO,
    subject: `[Portfolio Contact] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `
      <div style="font-family: 'Nunito', sans-serif; max-width: 560px; margin: 0 auto;
                  background: #fff0f8; border-radius: 20px; overflow: hidden;
                  border: 1.5px solid #ffb6d9;">
        <div style="background: linear-gradient(135deg, #ff6eb4, #d060c0);
                    padding: 24px 32px; color: white;">
          <h2 style="margin:0; font-size:1.3rem;">✉️ New Message from Portfolio</h2>
        </div>
        <div style="padding: 28px 32px; color: #2d1a30;">
          <p style="margin:0 0 8px;"><strong>Name:</strong> ${name}</p>
          <p style="margin:0 0 8px;"><strong>Email:</strong>
            <a href="mailto:${email}" style="color:#d04090;">${email}</a>
          </p>
          <p style="margin:0 0 16px;"><strong>Subject:</strong> ${subject}</p>
          <hr style="border:none; border-top:1px solid #ffb6d9; margin:16px 0;">
          <p style="white-space:pre-wrap; line-height:1.7;">${message}</p>
        </div>
        <div style="padding: 16px 32px; background:#fff; text-align:center;
                    font-size:0.78rem; color:#b07090;">
          Sent from Khadidja's portfolio 🌸
        </div>
      </div>
    `,
  });
}