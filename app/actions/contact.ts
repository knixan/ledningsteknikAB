"use server";

import nodemailer from "nodemailer";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(2000),
});

export type ContactInput = z.infer<typeof schema>;
export type ContactResult = { success: true } | { success: false; error: string };

export async function sendContact(data: ContactInput): Promise<ContactResult> {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { firstName, lastName, email, phone, city, message } = parsed.data;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Ledningsteknik Webb" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO ?? "info@ledningsteknik.se",
      replyTo: email,
      subject: `Kontaktformulär: ${firstName} ${lastName}`,
      text: [
        `Namn: ${firstName} ${lastName}`,
        `E-post: ${email}`,
        phone ? `Telefon: ${phone}` : null,
        city ? `Ort: ${city}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
      html: `
        <p><strong>Namn:</strong> ${firstName} ${lastName}</p>
        <p><strong>E-post:</strong> ${email}</p>
        ${phone ? `<p><strong>Telefon:</strong> ${phone}</p>` : ""}
        ${city ? `<p><strong>Ort:</strong> ${city}</p>` : ""}
        <hr />
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });
    return { success: true };
  } catch {
    return { success: false, error: "Kunde inte skicka meddelandet. Försök igen senare." };
  }
}
