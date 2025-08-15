import React from 'react';
import ReactDOMServer from 'react-dom/server';
import fs from 'fs';
import { Invoice } from './Invoice';
import { env } from '../env';

type Props = React.ComponentProps<typeof Invoice>;

export async function renderInvoiceHtml(props: Props) {
  const css = fs.existsSync(env.INVOICE_CSS_PATH) ? fs.readFileSync(env.INVOICE_CSS_PATH, 'utf8') : '';
  const html = ReactDOMServer.renderToString(<Invoice {...props} />);
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body class="bg-white">${html}</body></html>`;
}
