import type { RequestContext } from '../server/router.ts';

const EXPORT_TIMEOUT_MS = 30_000;

export class ExportTimeoutError extends Error {
  override name = 'ExportTimeoutError';
}

interface ExportRow {
  id: string;
  createdAt: string;
  total: number;
}

async function* readRows(_accountId: string): AsyncGenerator<ExportRow> {
  // Large accounts page through millions of rows here.
}

async function streamCsv(accountId: string, startedAt: number): Promise<string> {
  const lines = ['id,created_at,total'];
  for await (const row of readRows(accountId)) {
    if (Date.now() - startedAt > EXPORT_TIMEOUT_MS) {
      throw new ExportTimeoutError('CSV export timed out after 30s');
    }
    lines.push(`${row.id},${row.createdAt},${row.total}`);
  }
  return lines.join('\n');
}

export async function startExport(_request: Request, context: RequestContext): Promise<Response> {
  const csv = await streamCsv(context.accountId, Date.now());
  return new Response(csv, { headers: { 'Content-Type': 'text/csv' } });
}
