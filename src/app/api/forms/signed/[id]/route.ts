import type { NextRequest } from 'next/server';

import { currentUserOrNull } from '@/lib/dal';
import { getSignedRecord } from '@/lib/dal/forms';
import { contentDisposition } from '@/lib/http';
import { renderSignedPdf, signedPdfFilename } from '@/lib/signed-pdf';

export const dynamic = 'force-dynamic';

/**
 * The signed copy of a form, as a PDF. `[id]` is the assignment's id.
 *
 * A director may fetch any family's; a family only its own. The data layer
 * makes that decision and answers null for everything else — no such
 * assignment, not signed yet, someone else's — so all of those are the same
 * 404 here and a family cannot tell another family's signed form from one
 * that does not exist.
 *
 * The PDF is drawn from the database record on each request; the record is
 * what is kept (see `renderSignedPdf`). It is saved to the device by
 * default, since that is what the links are for; `?view=1` shows it in the
 * browser instead.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<Response> {
  const user = await currentUserOrNull();
  if (!user) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { id } = await params;
  const record = await getSignedRecord(id);
  if (!record) {
    return new Response('Not found', { status: 404 });
  }

  const pdf = await renderSignedPdf(record);
  const disposition = request.nextUrl.searchParams.get('view') === '1' ? 'inline' : 'attachment';

  return new Response(Buffer.from(pdf), {
    status: 200,
    headers: {
      'content-type': 'application/pdf',
      'content-length': String(pdf.byteLength),
      'cache-control': 'private, no-store',
      'content-disposition': contentDisposition(disposition, signedPdfFilename(record)),
      'x-content-type-options': 'nosniff',
    },
  });
}
