import nodemailer from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';
import { z } from 'zod';

const categoryMap: Record<string, { recipient: string; subject: string }> = {
  bug: { recipient: 'kontakt@plan4kick.de', subject: 'Fehler' },
  improvement: { recipient: 'kontakt@plan4kick.de', subject: 'Verbesserungsvorschlag' },
  other: { recipient: 'kontakt@plan4kick.de', subject: 'Sonstiges' },
};
const categoryKeys: string[] = Object.keys(categoryMap) as Array<keyof typeof categoryMap>;

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  category: z.object({
    name: z.string(),
    code: z.string().refine(val => categoryKeys.includes(val), {
      message: 'Invalid category code.',
    }),
  }),
  message: z.string().min(10),
});

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const result = schema.safeParse(body);

  if (result.success) {
    logger.debug(`Received contact form data: ${result.data}`);
  }
  else {
    logger.debug(`Validation failed: ${result.error}`);
    throw createError({
      statusCode: 400,
      statusMessage: 'Ungültige Eingaben',
      data: result.error.flatten(),
    });
  }

  const { name, email, category, message } = result.data;

  const config = useRuntimeConfig();

  const smtpConfig: SMTPTransport.Options = {
    host: config.smtp.host,
    port: Number(config.smtp.port),
    secure: Boolean(config.smtp.secure),
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
  };
  const transporter = nodemailer.createTransport(smtpConfig);

  await transporter.sendMail({
    from: config.smtp.from,
    to: categoryMap[category.code]?.recipient,
    replyTo: email,
    subject: `[${categoryMap[category.code]?.subject}] Nachricht von ${name}`,
    text: `Von: ${name} <${email}>\n\n${message}`,
  });

  logger.info(`Contact form submitted. Email sent to: ${categoryMap[category.code]?.recipient}`);

  return { success: true };
});
