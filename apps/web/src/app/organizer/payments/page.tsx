'use client';

import { useEffect, useState } from 'react';
import { formatCurrency } from '@/lib/utils';

interface Payment {
  id: string;
  eventTitle: string;
  customerName: string;
  amountPaise: number;
  method: string;
  reference: string;
  date: string;
  type: 'ADVANCE' | 'PARTIAL' | 'FINAL' | 'REFUND';
}

interface PaymentForm {
  eventTitle: string;
  customerName: string;
  amountRs: string;
  method: string;
  reference: string;
  date: string;
  type: string;
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<PaymentForm>({
    eventTitle: '', customerName: '', amountRs: '', method: 'UPI', reference: '',
    date: new Date().toISOString().split('T')[0], type: 'ADVANCE',
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('murthy_events_payments') || '[]');
    if (stored.length === 0) {
      setPayments([
        { id: 'p1', eventTitle: 'Priya & Rahul Wedding', customerName: 'Priya Sharma', amountPaise: 30000000, method: 'NEFT', reference: 'TXN001', date: '2025-01-15', type: 'ADVANCE' },
        { id: 'p2', eventTitle: 'Arun Corporate Summit', customerName: 'Arun Kumar', amountPaise: 10000000, method: 'UPI', reference: 'UPI-9876', date: '2025-02-05', type: 'PARTIAL' },
        { id: 'p3', eventTitle: 'Priya & Rahul Wedding', customerName: 'Priya Sharma', amountPaise: 50000000, method: 'Cheque', reference: 'CHQ-4521', date: '2025-01-28', type: 'PARTIAL' },
      ]);
    } else {
      setPayments(stored);
    }
  }, []);

  const save = () => {
    if (!form.eventTitle || !form.amountRs) return;
    const p: Payment = {
      id: `p-${Date.now()}`,
      eventTitle: form.eventTitle, customerName: form.customerName,
      amountPaise: Math.round(parseFloat(form.amountRs) * 100),
      method: form.method, reference: form.reference, date: form.date,
      type: form.type as Payment['type'],
    };
    const updated = [p, ...payments];
    setPayments(updated);
    localStorage.setItem('murthy_events_payments', JSON.stringify(updated));
    setShowForm(false);
    setForm({ eventTitle: '', customerName: '', amountRs: '', method: 'UPI', reference: '', date: new Date().toISOString().split('T')[0], type: 'ADVANCE' });
  };

  const totalCollected = payments.filter(p => p.type !== 'REFUND').reduce((s, p) => s + p.amountPaise, 0);
  const totalRefunded = payments.filter(p => p.type === 'REFUND').reduce((s, p) => s + p.amountPaise, 0);

  const TYPE_COLORS: Record<string, string> = {
    ADVANCE: 'bg-blue-500/20 text-blue-300',
    PARTIAL: 'bg-yellow-500/20 text-yellow-300',
    FINAL: 'bg-green-500/20 text-green-300',
    REFUND: 'bg-red-500/20 text-red-300',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Payments</h1>
            <p className="text-slate-400 mt-1">Track all received payments</p>
          </div>
          <button onClick={() => setShowForm(true)}
            className="px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:opacity-90 transition text-sm">
            + Record Payment
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5">
            <div className="text-green-300 text-xs font-semibold uppercase mb-1">Total Collected</div>
            <div className="text-green-400 text-2xl font-bold">{formatCurrency(totalCollected)}</div>
          </div>
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5">
            <div className="text-red-300 text-xs font-semibold uppercase mb-1">Total Refunded</div>
            <div className="text-red-400 text-2xl font-bold">{formatCurrency(totalRefunded)}</div>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-5">
            <div className="text-purple-300 text-xs font-semibold uppercase mb-1">Net Received</div>
            <div className="text-purple-400 text-2xl font-bold">{formatCurrency(totalCollected - totalRefunded)}</div>
          </div>
        </div>

        {/* Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-lg p-7">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Record Payment</h2>
                <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white text-2xl">×</button>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Event Title', field: 'eventTitle', placeholder: 'e.g. Priya & Rahul Wedding' },
                  { label: 'Customer Name', field: 'customerName', placeholder: 'Customer name' },
                  { label: 'Reference / TXN ID', field: 'reference', placeholder: 'optional' },
                ].map(({ label, field, placeholder }) => (
                  <div key={field}>
                    <label className="block text-sm text-slate-300 mb-1.5">{label}</label>
                    <input value={(form as Record<string, string>)[field]}
                      onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))}
                      placeholder={placeholder}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Amount (₹)</label>
                    <input type="number" value={form.amountRs}
                      onChange={e => setForm(p => ({ ...p, amountRs: e.target.value }))}
                      placeholder="e.g. 100000"
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Date</label>
                    <input type="date" value={form.date}
                      onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Method</label>
                    <select value={form.method} onChange={e => setForm(p => ({ ...p, method: e.target.value }))}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                      {['UPI', 'NEFT', 'RTGS', 'Cheque', 'Cash', 'Card'].map(m => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Type</label>
                    <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                      {['ADVANCE', 'PARTIAL', 'FINAL', 'REFUND'].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setShowForm(false)} className="px-5 py-2.5 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition text-sm">Cancel</button>
                <button onClick={save} className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:opacity-90 transition text-sm">Save</button>
              </div>
            </div>
          </div>
        )}

        {/* Payments Table */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/80">
                {['Event / Customer', 'Date', 'Method', 'Type', 'Amount'].map(h => (
                  <th key={h} className="text-left text-slate-400 text-xs font-semibold uppercase tracking-wider px-5 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {payments.map(p => (
                <tr key={p.id} className="hover:bg-slate-700/30 transition">
                  <td className="px-5 py-4">
                    <div className="text-white text-sm font-medium">{p.eventTitle}</div>
                    <div className="text-slate-400 text-xs">{p.customerName}</div>
                  </td>
                  <td className="px-5 py-4 text-slate-300 text-sm">{new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td className="px-5 py-4 text-slate-300 text-sm">{p.method}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${TYPE_COLORS[p.type]}`}>{p.type}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-semibold ${p.type === 'REFUND' ? 'text-red-400' : 'text-green-400'}`}>
                      {p.type === 'REFUND' ? '-' : '+'}{formatCurrency(p.amountPaise)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
