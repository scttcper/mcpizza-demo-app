import type { RequestContext } from '../server/router.ts';
import { loadLayout, loadWidgetData, type Layout, type Widget, type WidgetData } from './store.ts';

function renderWidget(widget: Widget, data: WidgetData): string {
  const series = data[widget.id] ?? [];
  return `<section data-widget="${widget.id}"><h2>${widget.title}</h2><p>${series.length} points</p></section>`;
}

/**
 * Renders every widget in an account's saved dashboard layout.
 * Accounts created before layouts existed have no `widgets` array yet.
 */
function renderWidgets(layout: Layout, data: WidgetData): string[] {
  const widgets = layout.widgets ?? [];
  return widgets.map((widget) => renderWidget(widget, data));
}

export async function renderDashboard(_request: Request, context: RequestContext): Promise<Response> {
  const [layout, data] = await Promise.all([loadLayout(context.accountId), loadWidgetData(context.accountId)]);
  const html = renderWidgets(layout, data).join('\n');
  return new Response(html, { headers: { 'Content-Type': 'text/html' } });
}
