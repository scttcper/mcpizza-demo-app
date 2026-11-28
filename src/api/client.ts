import type { RequestContext } from '../server/router.ts';

const UPSTREAM = 'https://reports.internal.example';

export class RateLimitError extends Error {
  override name = 'RateLimitError';
}

/**
 * Calls the upstream reporting service on behalf of an account.
 * The upstream allows 60 requests a minute per account.
 */
async function request(path: string, accountId: string): Promise<unknown> {
  const response = await fetch(`${UPSTREAM}${path}`, {
    headers: { 'X-Account-Id': accountId },
  });

  if (response.status === 429) {
    throw new RateLimitError('Upstream API rate limit exceeded (429)');
  }

  return response.json();
}

export async function fetchReports(_request: Request, context: RequestContext): Promise<Response> {
  return Response.json(await request('/reports', context.accountId));
}
