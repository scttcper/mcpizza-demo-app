import { renderDashboard } from '../dashboard/widgets.ts';
import { startExport } from '../export/csv.ts';
import { fetchReports } from '../api/client.ts';

export interface RequestContext {
  accountId: string;
  environment: 'production' | 'staging';
}

interface Route {
  method: 'GET' | 'POST';
  path: string;
  handler: (request: Request, context: RequestContext) => Promise<Response>;
}

const routes: Route[] = [
  { method: 'GET', path: '/dashboard', handler: renderDashboard },
  { method: 'POST', path: '/exports', handler: startExport },
  { method: 'GET', path: '/api/reports', handler: fetchReports },
];

export async function handleRequest(request: Request, context: RequestContext): Promise<Response> {
  const { pathname } = new URL(request.url);
  const route = routes.find((candidate) => candidate.method === request.method && candidate.path === pathname);

  if (!route) {
    return new Response('Not found', { status: 404 });
  }

  return await route.handler(request, context);
}
