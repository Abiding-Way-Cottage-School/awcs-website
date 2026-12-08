import 'server-only';

import { Resend } from 'resend';

import { school } from '@/content/site';

/**
 * Email the portal sends itself, as opposed to the sign-in links Auth.js
 * sends. Same Resend account and the same From address (AUTH_RESEND_FROM);
 * replies go to the directors' own inbox, since nobody reads the portal's.
 *
 * Nothing here throws. An email is always the second half of something that
 * has already happened — a form was sent, a signature was recorded — so a
 * failure comes back as a value for the caller to report, and the first half
 * stands.
 */

export type EmailMessage = {
  to: string;
  subject: string;
  /** Paragraphs of plain text; each becomes a paragraph in the HTML too. */
  paragraphs: string[];
  /** One button, set between the paragraphs at `buttonAfter` (default: after the first). */
  button?: { label: string; href: string };
  buttonAfter?: number;
  /** Lines under a rule at the foot: the sign-off. */
  signOff?: string;
  attachments?: { filename: string; content: Buffer }[];
};

export type EmailOutcome = {
  /** False when RESEND_API_KEY or AUTH_RESEND_FROM is missing; nothing was tried. */
  configured: boolean;
  /** Addresses the mail went out to. */
  sent: string[];
  /** Addresses it did not. */
  failed: string[];
};

/** The public address of the site, without a trailing slash, for links in mail. */
export function siteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://abidingwaycottageschool.com';
  return url.replace(/\/+$/, '');
}

function client(): { resend: Resend; from: string } | null {
  const apiKey = process.env.RESEND_API_KEY ?? process.env.AUTH_RESEND_KEY;
  const from = process.env.AUTH_RESEND_FROM;
  if (!apiKey || !from) return null;
  return { resend: new Resend(apiKey), from };
}

/** Resend takes at most this many messages in one batch call. */
const BATCH = 100;

/**
 * Sends each message to its one recipient. Several messages without
 * attachments go as a batch, which is one request however many families a
 * form goes to; a batch succeeds or fails together.
 */
export async function sendEmails(messages: EmailMessage[]): Promise<EmailOutcome> {
  const outcome: EmailOutcome = { configured: true, sent: [], failed: [] };
  if (messages.length === 0) return outcome;

  const c = client();
  if (!c) {
    console.error('[email] RESEND_API_KEY or AUTH_RESEND_FROM is not set; nothing sent.');
    return { configured: false, sent: [], failed: messages.map((m) => m.to) };
  }

  const payloads = messages.map((m) => ({
    from: c.from,
    to: m.to,
    replyTo: school.email,
    subject: m.subject,
    text: renderText(m),
    html: renderHtml(m),
    ...(m.attachments?.length ? { attachments: m.attachments } : {}),
  }));

  const batchable = payloads.length > 1 && payloads.every((p) => !('attachments' in p));

  if (batchable) {
    for (let i = 0; i < payloads.length; i += BATCH) {
      const chunk = payloads.slice(i, i + BATCH);
      const addresses = chunk.map((p) => p.to);
      try {
        const { error } = await c.resend.batch.send(chunk);
        if (error) {
          console.error('[email] batch refused', error);
          outcome.failed.push(...addresses);
        } else {
          outcome.sent.push(...addresses);
        }
      } catch (error) {
        console.error('[email] batch failed', error);
        outcome.failed.push(...addresses);
      }
    }
    return outcome;
  }

  for (const payload of payloads) {
    try {
      const { error } = await c.resend.emails.send(payload);
      if (error) {
        console.error('[email] refused', error);
        outcome.failed.push(payload.to);
      } else {
        outcome.sent.push(payload.to);
      }
    } catch (error) {
      console.error('[email] failed', error);
      outcome.failed.push(payload.to);
    }
  }
  return outcome;
}

// ---- Rendering ---------------------------------------------------------------

function buttonIndex(m: EmailMessage): number {
  return Math.min(m.buttonAfter ?? 1, m.paragraphs.length);
}

/** The plain-text part: the same words, the button as a bare address. */
export function renderText(m: EmailMessage): string {
  const blocks = [...m.paragraphs];
  if (m.button) blocks.splice(buttonIndex(m), 0, `${m.button.label}:\n${m.button.href}`);
  if (m.signOff) blocks.push(m.signOff);
  return blocks.join('\n\n') + '\n';
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const withBreaks = (text: string) => escapeHtml(text).replace(/\n/g, '<br>');

/**
 * The HTML part: one cream column in the school's colors, set in tables and
 * inline styles because that is what mail clients keep. The values are the
 * tokens from src/styles/tokens.css, written out; mail cannot read them.
 */
export function renderHtml(m: EmailMessage): string {
  const olive = '#31331F';
  const cream = '#EBE5DC';
  const ink = '#24221E';
  const bronze = '#645D3B';
  const rule = '#C7C1B9';
  const serif = "Georgia, 'Times New Roman', serif";
  const sans = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

  const p = (text: string) =>
    `<p style="margin:0 0 16px;font-family:${sans};font-size:16px;line-height:1.6;color:${ink};">${withBreaks(text)}</p>`;

  const blocks = m.paragraphs.map(p);
  if (m.button) {
    blocks.splice(
      buttonIndex(m),
      0,
      `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;"><tr><td style="background:${olive};">` +
        `<a href="${escapeHtml(m.button.href)}" style="display:inline-block;padding:14px 24px;font-family:${sans};font-size:13px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;text-decoration:none;color:${cream};">${escapeHtml(m.button.label)}</a>` +
        `</td></tr></table>`,
    );
  }

  const signOff = m.signOff
    ? `<p style="margin:24px 0 0;padding-top:20px;border-top:1px solid ${rule};font-family:${serif};font-size:16px;font-style:italic;line-height:1.5;color:${olive};">${withBreaks(m.signOff)}</p>`
    : '';

  return (
    `<!doctype html><html lang="en"><head><meta charset="utf-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(m.subject)}</title></head>` +
    `<body style="margin:0;padding:0;background:${cream};">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${cream};"><tr><td align="center" style="padding:32px 16px;">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;"><tr><td>` +
    `<p style="margin:0 0 24px;font-family:${sans};font-size:11px;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;color:${bronze};">${escapeHtml(school.name)}</p>` +
    blocks.join('') +
    signOff +
    `</td></tr></table></td></tr></table></body></html>`
  );
}
