import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib';

import { earlierSignatureStatement, signedCopy } from '@/content/portal-forms';
import { school } from '@/content/site';
import { formatDateTime, paragraphs } from '@/lib/format';
import { safeFilename } from '@/lib/http';

/**
 * The signed copy of a form, as a PDF: the text exactly as it was signed,
 * then the statement the signer confirmed, their typed signature, and what
 * the portal recorded about the moment.
 *
 * It is drawn fresh from the database record each time it is asked for. The
 * record is what is kept — `form_assignments` holds the snapshot of the text
 * and every detail printed here — and nothing writes to a signed row again,
 * so two downloads a year apart say the same thing (the file's own creation
 * date aside, which is the day it was downloaded).
 *
 * Set in the PDF's built-in Times and Helvetica, which need no font files
 * and cover Western European text. A character outside that set is printed
 * as "?" rather than failing the whole document.
 *
 * No `server-only` marker and no database access: this is a pure function of
 * the record, so it can be run and looked at on its own.
 */

export type SignedRecord = {
  assignmentId: string;
  formId: string;
  title: string;
  version: number;
  /** The text as signed. */
  body: string;
  signerName: string;
  /** The account's address when it signed; null for signatures made before it was recorded. */
  signerEmail: string | null;
  /** The account's address now. */
  accountEmail: string | null;
  familyName: string | null;
  signedAt: Date;
  ip: string | null;
  userAgent: string | null;
  /** The statement confirmed at signing; null for signatures made under the earlier wording. */
  statement: string | null;
};

// US Letter, in points.
const PAGE = { width: 612, height: 792 };
const MARGIN = { top: 72, bottom: 76, x: 72 };
const WIDTH = PAGE.width - MARGIN.x * 2;

const INK = rgb(0.141, 0.133, 0.118); // --aw-ink
const OLIVE = rgb(0.192, 0.2, 0.122); // --aw-olive
const BRONZE = rgb(0.392, 0.365, 0.231); // --aw-bronze
const RULE = rgb(0.78, 0.757, 0.725); // --aw-stone-light

type Fonts = { body: PDFFont; bold: PDFFont; italic: PDFFont; label: PDFFont };

export async function renderSignedPdf(record: SignedRecord): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const fonts: Fonts = {
    body: await doc.embedFont(StandardFonts.TimesRoman),
    bold: await doc.embedFont(StandardFonts.TimesRomanBold),
    italic: await doc.embedFont(StandardFonts.TimesRomanItalic),
    label: await doc.embedFont(StandardFonts.Helvetica),
  };
  const supported = new Set(fonts.body.getCharacterSet());

  /** Text the built-in fonts can draw: look-alikes for the common strays, "?" for the rest. */
  const clean = (text: string): string =>
    Array.from(
      text
        .normalize('NFC')
        .replace(/\t/g, '    ')
        .replace(/[  -  ]/g, ' ')
        .replace(/[​-‍﻿]/g, '')
        .replace(/[‐‑]/g, '-')
        .replace(/→/g, '->')
        .replace(/[☐□]/g, '[ ]')
        .replace(/[☑☒✓✔]/g, '[x]'),
    )
      .map((ch) => (supported.has(ch.codePointAt(0) ?? 0) ? ch : '?'))
      .join('');

  let page: PDFPage = doc.addPage([PAGE.width, PAGE.height]);
  let y = PAGE.height - MARGIN.top;

  const newPage = () => {
    page = doc.addPage([PAGE.width, PAGE.height]);
    y = PAGE.height - MARGIN.top;
  };
  /** Starts a new page unless `height` more points fit on this one. */
  const need = (height: number) => {
    if (y - height < MARGIN.bottom) newPage();
  };

  /** Breaks one line of text into lines no wider than `width`, splitting a word only if it must. */
  const wrap = (text: string, font: PDFFont, size: number, width: number): string[] => {
    const lines: string[] = [];
    let line = '';
    const fits = (s: string) => font.widthOfTextAtSize(s, size) <= width;

    for (const word of text.split(/ +/).filter(Boolean)) {
      const candidate = line ? `${line} ${word}` : word;
      if (fits(candidate)) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = word;
      while (!fits(line) && line.length > 1) {
        let cut = line.length - 1;
        while (cut > 1 && !fits(line.slice(0, cut))) cut -= 1;
        lines.push(line.slice(0, cut));
        line = line.slice(cut);
      }
    }
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  };

  type Style = { font: PDFFont; size: number; leading: number; color?: ReturnType<typeof rgb> };

  /** Draws text at the cursor, wrapped to `width` from `x`, moving the cursor down. */
  const write = (text: string, style: Style, x = MARGIN.x, width = WIDTH - (x - MARGIN.x)) => {
    // Split into lines first: a line break is not a character the font has.
    for (const source of text.replace(/\r\n?/g, '\n').split('\n')) {
      for (const line of wrap(clean(source).trim(), style.font, style.size, width)) {
        need(style.leading);
        y -= style.leading;
        page.drawText(line, { x, y, size: style.size, font: style.font, color: style.color ?? INK });
      }
    }
  };

  const rule = (gapAbove: number, gapBelow: number) => {
    need(gapAbove + gapBelow + 1);
    y -= gapAbove;
    page.drawLine({
      start: { x: MARGIN.x, y },
      end: { x: PAGE.width - MARGIN.x, y },
      thickness: 0.75,
      color: RULE,
    });
    y -= gapBelow;
  };

  const text: Style = { font: fonts.body, size: 11.5, leading: 16.5 };
  const small: Style = { font: fonts.label, size: 8, leading: 12, color: BRONZE };

  // ---- The form ----
  write(school.name.toUpperCase(), small);
  y -= 10;
  write(record.title, { font: fonts.bold, size: 21, leading: 26, color: OLIVE });
  y -= 4;
  write(`${signedCopy.version(record.version)} · ${signedCopy.kicker}`, {
    font: fonts.italic,
    size: 11,
    leading: 15,
    color: BRONZE,
  });
  rule(14, 8);

  for (const paragraph of paragraphs(record.body)) {
    write(paragraph, text);
    y -= 8;
  }

  // ---- The signature ----
  // The statement, the signature and the record beneath it are kept on one
  // page whenever they fit on one, so the signature is never parted from
  // what it confirms. If the form's text leaves too little room, the whole
  // block starts a fresh page.
  const statementLines = (record.statement ?? earlierSignatureStatement).split('\n');
  const statementHeight = statementLines.reduce((sum, line) => {
    const item = /^- /.test(line);
    const width = item ? WIDTH - 20 : WIDTH;
    const lines = wrap(clean(line.replace(/^- /, '')), text.font, text.size, width).length;
    return sum + lines * text.leading + 4;
  }, 0);
  const SIGNATURE_BLOCK = 270; // the typed name, its rule, and the eight rows
  need(
    Math.min(80 + statementHeight + SIGNATURE_BLOCK, PAGE.height - MARGIN.top - MARGIN.bottom),
  );

  rule(10, 6);
  write(signedCopy.signatureHeading, { font: fonts.bold, size: 14, leading: 20, color: OLIVE });
  y -= 4;
  write(signedCopy.statementLead, { font: fonts.italic, size: 11, leading: 15.5 });
  y -= 4;

  for (const line of statementLines) {
    const item = line.match(/^- (.*)$/);
    if (item) {
      need(text.leading);
      page.drawText('•', { x: MARGIN.x + 6, y: y - text.leading, size: text.size, font: fonts.body, color: INK });
      write(item[1] ?? '', text, MARGIN.x + 20);
    } else {
      write(line, text);
    }
    y -= 4;
  }

  // The typed name, set large over a line, as a signature sits on paper.
  // Room is found for it and the rows beneath together, so a signature is
  // not parted from its date by a page break.
  need(SIGNATURE_BLOCK);
  y -= 30;
  const name = clean(record.signerName);
  let nameSize = 22;
  while (nameSize > 12 && fonts.italic.widthOfTextAtSize(name, nameSize) > WIDTH * 0.7) nameSize -= 1;
  page.drawText(name, { x: MARGIN.x, y, size: nameSize, font: fonts.italic, color: OLIVE });
  y -= 7;
  page.drawLine({
    start: { x: MARGIN.x, y },
    end: { x: MARGIN.x + WIDTH * 0.7, y },
    thickness: 0.75,
    color: INK,
  });
  write(signedCopy.signatureLabel.toUpperCase(), small);
  y -= 14;

  const r = signedCopy.rows;
  const rows: [string, string][] = [
    [r.signedBy, record.signerName],
    [r.signedAt, `${formatDateTime(record.signedAt)} Eastern Time (${record.signedAt.toISOString()})`],
    [r.family, record.familyName ? `${record.familyName} family` : signedCopy.unknown],
    [
      r.email,
      record.signerEmail ??
        (record.accountEmail ? signedCopy.emailNow(record.accountEmail) : signedCopy.unknown),
    ],
    [r.ip, record.ip ?? signedCopy.unknown],
    [r.browser, record.userAgent ?? signedCopy.unknown],
    [r.form, `${record.title}, ${signedCopy.version(record.version).toLowerCase()} (${record.formId})`],
    [r.record, record.assignmentId],
  ];

  const labelWidth = 118;
  const value: Style = { font: fonts.body, size: 10.5, leading: 14.5 };
  for (const [label, content] of rows) {
    need(value.leading + 4);
    page.drawText(clean(label).toUpperCase(), {
      x: MARGIN.x,
      y: y - value.leading,
      size: 7.5,
      font: fonts.label,
      color: BRONZE,
    });
    write(content, value, MARGIN.x + labelWidth);
    y -= 4;
  }

  y -= 8;
  write(signedCopy.closing, { font: fonts.italic, size: 9.5, leading: 13.5, color: BRONZE });

  // ---- Footers, once the page count is known ----
  const pages = doc.getPages();
  const shortId = record.assignmentId.slice(0, 8);
  pages.forEach((p, i) => {
    // A long title is cut short so the footer stays on one line.
    let title = clean(record.title);
    const footerFor = (t: string) => clean(signedCopy.footer(t, shortId, i + 1, pages.length));
    let footer = footerFor(title);
    while (title.length > 8 && fonts.label.widthOfTextAtSize(footer, 7.5) > WIDTH) {
      title = title.slice(0, -1);
      footer = footerFor(`${title.trimEnd()}…`);
    }
    p.drawLine({
      start: { x: MARGIN.x, y: 54 },
      end: { x: PAGE.width - MARGIN.x, y: 54 },
      thickness: 0.5,
      color: RULE,
    });
    p.drawText(footer, { x: MARGIN.x, y: 42, size: 7.5, font: fonts.label, color: BRONZE });
  });

  doc.setTitle(`${record.title} — signed by ${record.signerName}`);
  doc.setAuthor(school.name);
  doc.setSubject(signedCopy.kicker);

  return doc.save();
}

/**
 * "Photo release - signed by Jane Smith - 2026-12-08.pdf", with anything a
 * file system would refuse taken out and a very long title cut short.
 */
export function signedPdfFilename(record: Pick<SignedRecord, 'title' | 'signerName' | 'signedAt'>): string {
  // The calendar day in the co-op's time zone, as YYYY-MM-DD.
  const day = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(record.signedAt);
  const stem = signedCopy.filename(record.title, record.signerName, day).replace(/\.pdf$/i, '');
  return `${safeFilename(stem).slice(0, 140).trimEnd()}.pdf`;
}
