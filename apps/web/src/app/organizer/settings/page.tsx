'use client';

import { useState } from 'react';

export default function OrganizerSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    businessName: 'Murthy Events',
    tagline: 'Creating Memories That Last Forever',
    ownerName: 'Murthy',
    email: 'concierge@murthyevents.in',
    phone: '9876543210',
    address: 'Hyderabad, Telangana',
    gst: '',
    pan: '',
    website: 'https://murthyevents.in',
    bankName: '',
    accountNumber: '',
    ifsc: '',
  });

  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const save = () => {
    localStorage.setItem('murthy_events_settings', JSON.stringify(form));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 mb-6">
      <h3 className="text-white font-semibold text-lg mb-5 pb-3 border-b border-slate-700">{title}</h3>
      <div className="grid grid-cols-2 gap-5">{children}</div>
    </div>
  );

  const Field = ({ label, field, type = 'text', full = false, placeholder = '' }: { label: string; field: string; type?: string; full?: boolean; placeholder?: string }) => (
    <div className={full ? 'col-span-2' : ''}>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <input
        type={type}
        value={(form as Record<string, string>)[field]}
        onChange={e => update(field, e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Business Settings</h1>
          <p className="text-slate-400 mt-1">Manage your company profile, billing details, and preferences</p>
        </div>

        <Section title="🏢 Business Profile">
          <Field label="Business Name" field="businessName" full />
          <Field label="Tagline" field="tagline" full placeholder="Your brand tagline" />
          <Field label="Owner / Contact Name" field="ownerName" />
          <Field label="Website" field="website" placeholder="https://" />
        </Section>

        <Section title="📞 Contact Information">
          <Field label="Email" field="email" type="email" />
          <Field label="Phone" field="phone" />
          <Field label="Address" field="address" full placeholder="City, State" />
        </Section>

        <Section title="🧾 Tax & Compliance">
          <Field label="GST Number" field="gst" placeholder="22AAAAA0000A1Z5" />
          <Field label="PAN Number" field="pan" placeholder="AAAAA0000A" />
        </Section>

        <Section title="🏦 Bank Details">
          <Field label="Bank Name" field="bankName" placeholder="e.g. HDFC Bank" />
          <Field label="Account Number" field="accountNumber" />
          <Field label="IFSC Code" field="ifsc" placeholder="e.g. HDFC0001234" />
        </Section>

        <div className="flex justify-end gap-4">
          {saved && (
            <div className="flex items-center gap-2 text-green-400 font-medium">
              <span>✅</span> Settings saved successfully!
            </div>
          )}
          <button onClick={save}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:opacity-90 transition">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
