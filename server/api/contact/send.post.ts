import nodemailer from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  category: z.string().email(),
  message: z.string().min(10),
});

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const result = schema.safeParse(body);

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ungültige Eingaben',
      data: result.error.flatten(),
    });
  }

  const { name, email, category, message } = result.data;

  const config = useRuntimeConfig();

  const smtpConfig: SMTPTransport.Options = {
    host: config.smtpHost as string,
    port: Number(config.smtpPort),
    secure: false,
    auth: {
      user: config.smtpUser as string ?? '',
      pass: config.smtpPass as string ?? '',
    },
  };
  const transporter = nodemailer.createTransport(smtpConfig);

  await transporter.sendMail({
    from: `"Kontaktformular" <${config.smtpUser}>`,
    to: category, // direkt aus Dropdown-Wert
    subject: `Kontaktformular: Nachricht von ${name}`,
    text: `Von: ${name} <${email}>\n\n${message}`,
  });

  return { success: true };
});
