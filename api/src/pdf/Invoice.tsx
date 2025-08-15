import React from 'react';

type Item = { name: string; qty: number; rate: number; total: number; gst: number };
type Props = { invoiceNo: string; date: Date; user: string; items: Item[]; subTotal: number; gstTotal: number; grandTotal: number };

export function Invoice({ invoiceNo, date, items, subTotal, gstTotal, grandTotal }: Props) {
  return (
    <div className="mx-auto max-w-[794px] p-8 font-sans text-sm">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold">INVOICE</div>
        <div className="text-right">
          <div className="text-xs text-gray-500">Invoice No.</div>
          <div className="font-medium">{invoiceNo}</div>
          <div className="text-xs text-gray-500 mt-2">Date</div>
          <div className="font-medium">{new Date(date).toLocaleDateString()}</div>
        </div>
      </div>

      <div className="mt-8 border border-gray-200 rounded-md overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 px-4 py-2 text-xs font-medium text-gray-600">
          <div className="col-span-6">Product</div>
          <div className="col-span-2 text-right">Qty</div>
          <div className="col-span-2 text-right">Rate</div>
          <div className="col-span-2 text-right">Total</div>
        </div>
        {items.map((it, idx) => (
          <div key={idx} className="grid grid-cols-12 px-4 py-3 border-t border-gray-100">
            <div className="col-span-6">{it.name}</div>
            <div className="col-span-2 text-right">{it.qty}</div>
            <div className="col-span-2 text-right">{it.rate.toFixed(2)}</div>
            <div className="col-span-2 text-right">{it.total.toFixed(2)}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-12 gap-4">
        <div className="col-span-6"></div>
        <div className="col-span-6 space-y-2">
          <div className="flex justify-between text-sm">
            <div>Sub Total</div>
            <div>{subTotal.toFixed(2)}</div>
          </div>
          <div className="flex justify-between text-sm">
            <div>GST 18%</div>
            <div>{gstTotal.toFixed(2)}</div>
          </div>
          <div className="flex justify-between text-base font-semibold border-t pt-2">
            <div>Grand Total</div>
            <div>{grandTotal.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-xs text-gray-500">Thank you for your business.</div>
    </div>
  );
}
