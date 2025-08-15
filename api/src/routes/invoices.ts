import { Router } from 'express';
import { z } from 'zod';
import Invoice from '../models/Invoice';
import { requireAuth } from '../middleware/auth';
import { renderInvoiceHtml } from '../pdf/render';
import { generateInvoicePdf } from '../pdf/generate';

const router = Router();

const itemSchema = z.object({ name: z.string().min(1), qty: z.number().positive(), rate: z.number().nonnegative() });
const createSchema = z.object({ items: z.array(itemSchema).min(1) });

router.post('/generate', requireAuth, async (req, res) => {
  const { items } = createSchema.parse(req.body);

  const computed = items.map(i => {
    const total = +(i.qty * i.rate).toFixed(2);
    const gst = +(total * 0.18).toFixed(2);
    return { ...i, total, gst };
  });
  const subTotal = +computed.reduce((s, i) => s + i.total, 0).toFixed(2);
  const gstTotal = +computed.reduce((s, i) => s + i.gst, 0).toFixed(2);
  const grandTotal = +(subTotal + gstTotal).toFixed(2);

  const invoice = await Invoice.create({
    user: (req as any).userId,
    items: computed,
    subTotal,
    gstTotal,
    grandTotal,
    date: new Date()
  });

  const html = await renderInvoiceHtml({
    invoiceNo: invoice.id,
    date: invoice.date,
    items: computed,
    subTotal,
    gstTotal,
    grandTotal,
    user: (req as any).userId
  });

  const pdf = await generateInvoicePdf(html);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=invoice_${invoice.id}.pdf`);
  res.send(pdf);
});

router.get('/:id', requireAuth, async (req, res) => {
  const inv = await Invoice.findOne({ _id: req.params.id, user: (req as any).userId });
  if (!inv) return res.status(404).json({ message: 'Not found' });
  res.json(inv);
});

export default router;
