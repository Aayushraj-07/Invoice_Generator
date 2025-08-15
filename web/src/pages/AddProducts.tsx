import { useAppDispatch, useAppSelector } from '@/store';
import { addItem, removeItem, setItem } from '@/features/invoiceSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';

export default function AddProducts() {
  const items = useAppSelector(s => s.invoice.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const totals = items.map(i => {
    const total = +(i.qty * i.rate).toFixed(2);
    const gst = +(total * 0.18).toFixed(2);
    return { total, gst };
  });
  const subTotal = +totals.reduce((s, t) => s + t.total, 0).toFixed(2);
  const gstTotal = +totals.reduce((s, t) => s + t.gst, 0).toFixed(2);
  const grandTotal = +(subTotal + gstTotal).toFixed(2);

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Add Products</h1>
      <div className="space-y-4">
        {items.map((it, idx) => (
          <div key={idx} className="grid grid-cols-12 gap-3 items-end">
            <div className="col-span-6">
              <Input placeholder="Product name" value={it.name}
                     onChange={e => dispatch(setItem({ index: idx, item: { ...it, name: e.target.value } }))} />
            </div>
            <div className="col-span-2">
              <Input type="number" min={1} value={it.qty}
                     onChange={e => dispatch(setItem({ index: idx, item: { ...it, qty: Number(e.target.value) || 0 } }))} />
            </div>
            <div className="col-span-2">
              <Input type="number" min={0} step="0.01" value={it.rate}
                     onChange={e => dispatch(setItem({ index: idx, item: { ...it, rate: Number(e.target.value) || 0 } }))} />
            </div>
            <div className="col-span-2 text-right">
              <div className="text-sm">₹{(it.qty * it.rate).toFixed(2)}</div>
              <div className="text-xs text-gray-500">GST 18% ₹{((it.qty * it.rate) * 0.18).toFixed(2)}</div>
            </div>
            <div className="col-span-12 flex justify-between">
              <Button variant="secondary" onClick={() => dispatch(addItem())}>Add another</Button>
              {items.length > 1 && <Button variant="destructive" onClick={() => dispatch(removeItem(idx))}>Remove</Button>}
            </div>
          </div>
        ))}
      </div>
      <div className="border rounded-md p-4 space-y-2">
        <div className="flex justify-between"><span>Sub Total</span><span>₹{subTotal.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>GST 18%</span><span>₹{gstTotal.toFixed(2)}</span></div>
        <div className="flex justify-between font-semibold text-lg border-t pt-2"><span>Grand Total</span><span>₹{grandTotal.toFixed(2)}</span></div>
      </div>
      <div className="flex justify-end">
        <Button onClick={() => navigate('/generate')}>Next</Button>
      </div>
    </div>
  );
}
