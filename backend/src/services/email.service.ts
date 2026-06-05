import { env } from '../config/env';

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

/**
 * Sends the contact form message via Resend if RESEND_API_KEY is configured;
 * otherwise logs to console (dev fallback).
 */
export const sendContactMessage = async (payload: ContactPayload): Promise<void> => {
  const { name, email, message } = payload;

  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) {
    console.log('[email] (dry-run) Contact message from', name, '<' + email + '>:');
    console.log(message);
    return;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: env.EMAIL_FROM,
      reply_to: email,
      subject: `Portfolio contact — ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Email send failed: ${response.status} ${text}`);
  }
};
