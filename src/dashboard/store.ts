export interface Widget {
  id: string;
  title: string;
}

export interface Layout {
  widgets: Widget[];
}

export type WidgetData = Record<string, number[]>;

const layouts = new Map<string, Layout>();

export async function loadLayout(accountId: string): Promise<Layout> {
  // Legacy accounts have a layout row with no widgets column.
  return layouts.get(accountId) ?? ({} as Layout);
}

export async function loadWidgetData(_accountId: string): Promise<WidgetData> {
  return {};
}
