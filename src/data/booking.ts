/**
 * Live availability from feratel Deskline (the hosts' booking calendar at Alpbachtal Tourismus).
 * The site reads the same public endpoint the official feratel "booking&more" widget uses
 * (webapi.deskline.net, CORS open, needs the DW-Source / DW-SessionId headers) and shows only
 * free / booked days. Booking stays an enquiry to the hosts.
 * IDs from the hosts' feratel WebClient (Zusatzmodule → Website Widgets, 21 Dec 2026).
 * Per night: available > 0 = free, 0 = closed, -1001 = booked.
 */
export const FERATEL = {
  api: 'https://webapi.deskline.net',
  owner: 'accalpbach',
  db: 'AT3',
  spId: 'fbd7d977-2a6e-4dde-82e4-22c1c4f22ebe', // service provider: Ferienhaus Untermoos
  productId: 'a42bff02-b079-45c4-9c1c-b5232952fb50', // the whole house
  months: 12,
  // booking widget (Website Widgets → Widget Code Generator)
  widgetId: 'e1ac6c09-a0f3-4d32-874a-239147e08140',
  widgetScript: 'https://resc.deskline.net/DW5/start/ACCALPBACH/e1ac6c09-a0f3-4d32-874a-239147e08140/index.js',
} as const;
