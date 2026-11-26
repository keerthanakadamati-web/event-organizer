'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatCurrency } from '@/lib/utils';

type Step = 1 | 2 | 3;

interface FormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  eventType: string;
  title: string;
  date: string;
  venue: string;
  guestCount: string;
  budgetPaise: string;
  notes: string;
}

const EVENT_TYPES = [
  'Wedding', 'Reception', 'Engagement', 'Birthday', 'Corporate', 
  'Baby Shower', 'Naming Ceremony', 'Anniversary', 'Farewell', 'Other'
];

export default function NewEventPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>({
    customerName: '', customerPhone: '', customerEmail: '',
    eventType: 'Wedding', title: '', date: '', venue: '',
    guestCount: '', budgetPaise: '', notes: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const update = (field: keyof FormData, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const validateStep1 = () => {
    const e: Partial<FormData> = {};
    if (!form.customerName.trim()) e.customerName = 'Name is required';
    if (!/^\d{10}$/.test(form.customerPhone)) e.customerPhone = 'Enter valid 10-digit mobile';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Partial<FormData> = {};
    if (!form.title.trim()) e.title = 'Event title is required';
    if (!form.date) e.date = 'Date is required';
    if (!form.venue.trim()) e.venue = 'Venue is required';
    if (!form.guestCount || isNaN(Number(form.guestCount)) || Number(form.guestCount) < 1)
      e.guestCount = 'Enter valid guest count';
    if (!form.budgetPaise || isNaN(Number(form.budgetPaise)))
      e.budgetPaise = 'Enter budget in ₹';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleSubmit = () => {
    const existing = JSON.parse(localStorage.getItem('murthy_events_list') || '[]');
    const newEvent = {
      id: `EVT-${Date.now()}`,
      code: `ME${new Date().getFullYear()}-${String(existing.length + 1).padStart(3, '0')}`,
      title: form.title,
      eventType: form.eventType,
      customerName: form.customerName,
      customerPhone: form.customerPhone,
      customerEmail: form.customerEmail,
      date: form.date,
      venue: form.venue,
      guestCount: parseInt(form.guestCount),
      budgetPaise: Math.round(parseFloat(form.budgetPaise) * 100),
      notes: form.notes,
      status: 'PLANNING',
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('murthy_events_list', JSON.stringify([...existing, newEvent]));
    router.push('/organizer/events');
  };

  const steps = ['Customer', 'Event Details', 'Confirm'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button onClick={() => router.back()}
            className="text-purple-300 hover:text-white mb-4 flex items-center gap-2 text-sm">
            ← Back
          </button>
          <h1 className="text-3xl font-bold text-white">Create New Event</h1>
          <p className="text-purple-300 mt-1">Fill in the details to create a new event workspace</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step > i + 1 ? 'bg-green-500 text-white' :
                step === i + 1 ? 'bg-purple-600 text-white ring-4 ring-purple-900' :
                'bg-slate-700 text-slate-400'
              }`}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className={`ml-2 text-sm font-medium ${step === i + 1 ? 'text-white' : 'text-slate-400'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`flex-1 h-px mx-4 ${step > i + 1 ? 'bg-green-500' : 'bg-slate-700'}`} style={{minWidth: '3rem'}} />}
            </div>
          ))}
        </div>

        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-8">
          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-white mb-4">Customer Information</h2>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Full Name *</label>
                <input value={form.customerName} onChange={e => update('customerName', e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                {errors.customerName && <p className="text-red-400 text-sm mt-1">{errors.customerName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Mobile Number *</label>
                <input value={form.customerPhone} onChange={e => update('customerPhone', e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                {errors.customerPhone && <p className="text-red-400 text-sm mt-1">{errors.customerPhone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <input value={form.customerEmail} onChange={e => update('customerEmail', e.target.value)}
                  type="email" placeholder="optional"
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-white mb-4">Event Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Event Title *</label>
                  <input value={form.title} onChange={e => update('title', e.target.value)}
                    placeholder="e.g. Priya & Rahul Wedding"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Event Type *</label>
                  <select value={form.eventType} onChange={e => update('eventType', e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                    {EVENT_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Event Date *</label>
                  <input type="date" value={form.date} onChange={e => update('date', e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  {errors.date && <p className="text-red-400 text-sm mt-1">{errors.date}</p>}
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Venue *</label>
                  <input value={form.venue} onChange={e => update('venue', e.target.value)}
                    placeholder="e.g. Taj Krishna, Hyderabad"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  {errors.venue && <p className="text-red-400 text-sm mt-1">{errors.venue}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Guest Count *</label>
                  <input type="number" value={form.guestCount} onChange={e => update('guestCount', e.target.value)}
                    placeholder="e.g. 300"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  {errors.guestCount && <p className="text-red-400 text-sm mt-1">{errors.guestCount}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Budget (₹) *</label>
                  <input type="number" value={form.budgetPaise} onChange={e => update('budgetPaise', e.target.value)}
                    placeholder="e.g. 1200000"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  {errors.budgetPaise && <p className="text-red-400 text-sm mt-1">{errors.budgetPaise}</p>}
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Notes</label>
                  <textarea value={form.notes} onChange={e => update('notes', e.target.value)}
                    rows={3} placeholder="Special requirements, preferences..."
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white mb-4">Confirm & Create</h2>
              <div className="bg-slate-900/50 rounded-xl p-6 space-y-3">
                <Row label="Customer" value={form.customerName} />
                <Row label="Mobile" value={form.customerPhone} />
                {form.customerEmail && <Row label="Email" value={form.customerEmail} />}
                <div className="border-t border-slate-700 my-2" />
                <Row label="Event Title" value={form.title} />
                <Row label="Type" value={form.eventType} />
                <Row label="Date" value={form.date} />
                <Row label="Venue" value={form.venue} />
                <Row label="Guests" value={`${form.guestCount} pax`} />
                <Row label="Budget" value={formatCurrency(parseFloat(form.budgetPaise) * 100)} />
                {form.notes && <Row label="Notes" value={form.notes} />}
              </div>
              <div className="bg-purple-900/30 border border-purple-700/50 rounded-xl p-4 text-sm text-purple-200">
                ✨ An event workspace will be created with a unique code. You can then add tasks, vendors, and quotations from the workspace.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button onClick={() => step > 1 ? setStep((step - 1) as Step) : router.back()}
              className="px-6 py-3 rounded-xl bg-slate-700 text-white hover:bg-slate-600 transition font-medium">
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            {step < 3 ? (
              <button onClick={handleNext}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:opacity-90 transition">
                Next →
              </button>
            ) : (
              <button onClick={handleSubmit}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold hover:opacity-90 transition">
                🎉 Create Event
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-400">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  );
}
