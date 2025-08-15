import { useAppSelector } from '@/store';
import { postPdf } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function GeneratePdf() {
  const items = useAppSelector(s => s.invoice.items);
  const [url, setUrl] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: () => postPdf('/api/invoices/generate', { items }),
    onSuccess: blob => {
      const u = URL.createObjectURL(blob);
      setUrl(u);
      const a = document.createElement('a');
      a.href = u;
      a.download = 'invoice.pdf';
      a.click();
    }
  });

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Generate Invoice PDF</h1>
      <Button onClick={() => mutation.mutate()} disabled={mutation.isLoading}>{mutation.isLoading ? 'Generating…' : 'Generate PDF'}</Button>
      {url && <a className="text-sm underline block" href={url} download="invoice.pdf">Download again</a>}
      {mutation.isError && <p className="text-sm text-red-500">Failed to generate. Please login and try again.</p>}
    </div>
  );
}
