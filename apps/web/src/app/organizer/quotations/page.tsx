'use client';

import { useEffect, useState } from 'react';
import { formatCurrency } from '@/lib/utils';

interface QuotationItem { description: string; qty: number; unitPaise: number; }

interface Quotation {
  id: string;
  code: string;
  eventTitle: string;
  customerName: string;
  items: QuotationItem[];
  discountPaise: number;
  taxPercent: number;
  status: 'DRAFT' | 'SENT' | 'APPROVED' | 'REVISED' | 'REJECTED';
  createdAt: string;
  validUntil: string;
}

function subtotal(items: QuotationItem[]) {
  return items.reduce((s, i) => s + i.qty * i.unitPaise, 0);
}
function grandTotal(q: Quotation) {
  const sub = subtotal(q.items);
  const afterDisc = sub - q.discountPaise;
  return Math.round(afterDisc * (1 + q.taxPercent / 100));
}

const STATUS_COLORS: Record<string, string> = {
  DRAFT: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  SENT: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  APPROVED: 'bg-green-500/20 text-green-300 border-green-500/30',
  REVISED: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  REJECTED: 'bg-red-500/20 text-red-300 border-red-500/30',
};

export default function QuotationsPage() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [newItems, setNewItems] = useState<QuotationItem[]>([
    { description: '', qty: 1, unitPaise: 0 },
  ]);
  const [form, setForm] = useState({ eventTitle: '', customerName: '', discountPaise: '0', taxPercent: '18', validDays: '7' });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('murthy_events_quotations') || '[]');
    if (stored.length === 0) {
      // Demo data
      const demos: Quotation[] = [
        {
          id: 'q1', code: 'QTN-2025-001',
          eventTitle: 'Priya & Rahul Wedding', customerName: 'Priya Sharma',
          items: [
            { description: 'Venue Decoration (Floral)', qty: 1, unitPaise: 15000000 },
            { description: 'Catering (300 pax)', qty: 300, unitPaise: 120000 },
            { description: 'Photography & Videography', qty: 1, unitPaise: 8000000 },
          ],
          discountPaise: 500000, taxPercent: 18,
          status: 'SENT', createdAt: '2025-01-10T10:00:00Z', validUntil: '2025-01-17T10:00:00Z'
        },
        {
          id: 'q2', code: 'QTN-2025-002',
          eventTitle: 'Arun Corporate Summit', customerName: 'Arun Kumar',
          items: [
            { description: 'Conference Hall Setup', qty: 1, unitPaise: 5000000 },
            { description: 'AV Equipment', qty: 1, unitPaise: 2500000 },
            { description: 'Catering (100 pax, Lunch)', qty: 100, unitPaise: 80000 },
          ],
          discountPaise: 0, taxPercent: 18,
          status: 'APPROVED', createdAt: '2025-02-01T09:00:00Z', validUntil: '2025-02-08T09:00:00Z'
        },
      ];
      setQuotations(demos);
    } else {
      setQuotations(stored);
    }
  }, []);

  const saveQuotation = () => {
    const validItems = newItems.filter(i => i.description.trim());
    if (!form.eventTitle || !form.customerName || validItems.length === 0) return;
    const q: Quotation = {
      id: `q-${Date.now()}`,
      code: `QTN-${new Date().getFullYear()}-${String(quotations.length + 1).padStart(3, '0')}`,
      eventTitle: form.eventTitle,
      customerName: form.customerName,
      items: validItems,
      discountPaise: Math.round(parseFloat(form.discountPaise || '0') * 100),
      taxPercent: parseFloat(form.taxPercent || '18'),
      status: 'DRAFT',
      createdAt: new Date().toISOString(),
      validUntil: new Date(Date.now() + parseInt(form.validDays) * 86400000).toISOString(),
    };
    const updated = [q, ...quotations];
    setQuotations(updated);
    localStorage.setItem('murthy_events_quotations', JSON.stringify(updated));
    setShowNew(false);
    setNewItems([{ description: '', qty: 1, unitPaise: 0 }]);
    setForm({ eventTitle: '', customerName: '', discountPaise: '0', taxPercent: '18', validDays: '7' });
  };

  const addItem = () => setNewItems(p => [...p, { description: '', qty: 1, unitPaise: 0 }]);
  const removeItem = (i: number) => setNewItems(p => p.filter((_, idx) => idx !== i));
  const updateItem = (i: number, k: keyof QuotationItem, v: string | number) =>
    setNewItems(p => p.map((item, idx) => idx === i ? { ...item, [k]: v } : item));

  const previewTotal = () => {
    const sub = newItems.reduce((s, i) => s + i.qty * (i.unitPaise || 0), 0);
    const afterDisc = sub - Math.round(parseFloat(form.discountPaise || '0') * 100);
    return Math.round(afterDisc * (1 + parseFloat(form.taxPercent || '0') / 100));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Quotations</h1>
            <p className="text-slate-400 mt-1">{quotations.length} quotation{quotations.length !== 1 ? 's' : ''} created</p>
          </div>
          <button onClick={() => setShowNew(true)}
            className="px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:opacity-90 transition text-sm">
            + New Quotation
          </button>
        </div>

        {/* New Quotation Modal */}
        {showNew && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">New Quotation</h2>
                <button onClick={() => setShowNew(false)} className="text-slate-400 hover:text-white text-2xl">×</button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Event Title', field: 'eventTitle', placeholder: 'e.g. Priya & Rahul Wedding' },
                  { label: 'Customer Name', field: 'customerName', placeholder: 'Customer name' },
                ].map(({ label, field, placeholder }) => (
                  <div key={field}>
                    <label className="block text-sm text-slate-300 mb-2">{label}</label>
                    <input value={(form as Record<string, string>)[field]}
                      onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))}
                      placeholder={placeholder}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm" />
                  </div>
                ))}
              </div>

              {/* Line Items */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-slate-300">Line Items</label>
                  <button onClick={addItem} className="text-purple-400 text-sm hover:text-purple-300">+ Add Item</button>
                </div>
                <div className="space-y-2">
                  <div className="grid grid-cols-12 gap-2 text-xs text-slate-500 px-1">
                    <span className="col-span-6">Description</span>
                    <span className="col-span-2 text-center">Qty</span>
                    <span className="col-span-3 text-right">Unit Price (₹)</span>
                    <span className="col-span-1"></span>
                  </div>
                  {newItems.map((item, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2">
                      <input value={item.description}
                        onChange={e => updateItem(i, 'description', e.target.value)}
                        placeholder="Description"
                        className="col-span-6 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500" />
                      <input type="number" value={item.qty}
                        onChange={e => updateItem(i, 'qty', parseInt(e.target.value) || 1)}
                        className="col-span-2 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm text-center focus:outline-none focus:ring-1 focus:ring-purple-500" />
                      <input type="number"
                        value={item.unitPaise ? item.unitPaise / 100 : ''}
                        onChange={e => updateItem(i, 'unitPaise', Math.round(parseFloat(e.target.value || '0') * 100))}
                        placeholder="0"
                        className="col-span-3 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm text-right focus:outline-none focus:ring-1 focus:ring-purple-500" />
                      <button onClick={() => removeItem(i)} className="col-span-1 text-red-400 hover:text-red-300 flex items-center justify-center">×</button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Discount (₹)</label>
                  <input type="number" value={form.discountPaise}
                    onChange={e => setForm(p => ({ ...p, discountPaise: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-2">GST %</label>
                  <input type="number" value={form.taxPercent}
                    onChange={e => setForm(p => ({ ...p, taxPercent: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Valid For (Days)</label>
                  <input type="number" value={form.validDays}
                    onChange={e => setForm(p => ({ ...p, validDays: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 mb-6 text-right">
                <span className="text-slate-400 text-sm">Grand Total (incl. GST): </span>
                <span className="text-green-400 font-bold text-xl">{formatCurrency(previewTotal())}</span>
              </div>

              <div className="flex justify-end gap-3">
                <button onClick={() => setShowNew(false)} className="px-6 py-2.5 rounded-xl bg-slate-700 text-white hover:bg-slate-600 transition text-sm">Cancel</button>
                <button onClick={saveQuotation} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:opacity-90 transition text-sm">
                  Save Quotation
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Quotation List */}
        <div className="space-y-4">
          {quotations.map(q => (
            <div key={q.id} className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 hover:border-purple-500/50 transition">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-slate-400 text-sm font-mono">{q.code}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${STATUS_COLORS[q.status]}`}>{q.status}</span>
                  </div>
                  <h3 className="text-white font-semibold text-lg">{q.eventTitle}</h3>
                  <p className="text-slate-400 text-sm">Customer: {q.customerName} · {q.items.length} line items</p>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold text-xl">{formatCurrency(grandTotal(q))}</div>
                  <div className="text-slate-500 text-xs">Valid until {new Date(q.validUntil).toLocaleDateString('en-IN')}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
