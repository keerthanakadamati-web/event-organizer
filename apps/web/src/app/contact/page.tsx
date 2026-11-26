'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Phone, Mail, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

const EnquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  email: z.string().email('Enter a valid email address').optional().or(z.literal('')),
  eventType: z.string().min(1, 'Please select celebration type'),
  preferredDate: z.string().min(1, 'Preferred event date is required'),
  location: z.string().min(2, 'City / Venue location is required'),
  guestEstimate: z.string().min(1, 'Approximate guest count required'),
  budgetRange: z.string().min(1, 'Select budget range'),
  message: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof EnquirySchema>;

const EVENT_TYPES = [
  'Royal Wedding',
  'Wedding Reception',
  'Engagement & Ring Ceremony',
  'Half Saree / Rithu Kala Function',
  'Haldi / Mehendi / Sangeet',
  'Milestone Birthday',
  'Anniversary Celebration',
  'Corporate Gala / Summit',
  'Cultural Celebration / Housewarming',
];

const BUDGET_RANGES = [
  '₹3,00,000 - ₹5,00,000',
  '₹5,00,000 - ₹10,00,000',
  '₹10,00,000 - ₹20,00,000',
  '₹20,00,000 - ₹50,00,000',
  '₹50,00,000+',
];

export default function ContactEnquiryPage() {
  const [submittedNumber, setSubmittedNumber] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(EnquirySchema),
    defaultValues: {
      eventType: 'Royal Wedding',
      budgetRange: '₹10,00,000 - ₹20,00,000',
      location: 'Hyderabad',
    },
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    // Generate unique inquiry reference
    const enquiryId = 'ENQ-' + Math.floor(100000 + Math.random() * 900000);
    const newLead = {
      id: enquiryId,
      ...data,
      createdAt: new Date().toISOString(),
      status: 'NEW',
    };

    // Store in local CRM store so Organizer CRM can view it live
    try {
      const existing = localStorage.getItem('murthy_events_leads');
      const leads = existing ? JSON.parse(existing) : [];
      leads.unshift(newLead);
      localStorage.setItem('murthy_events_leads', JSON.stringify(leads));
    } catch {}

    setSubmittedNumber(enquiryId);
    reset();
  };

  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Header */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Concierge Consultation
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Plan Your Celebration With Us
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Share your envisioned date, venue ideas, and celebration requirements. Our senior wedding
            consultants will prepare an itemized preliminary proposal within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Murthy Events Concierge
            </h2>
            <p className="text-sm text-neutral-300 font-light leading-relaxed">
              We welcome families to schedule an in-person design consultation at our Jubilee Hills
              experience studio or connect digitally via video conference.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-navy-800/60 border border-gold-500/20">
              <MapPin className="h-6 w-6 text-gold-400 shrink-0 mt-1" />
              <div className="space-y-1">
                <h3 className="font-semibold text-white text-sm">Experience Studio</h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-navy-800/60 border border-gold-500/20">
              <Phone className="h-6 w-6 text-gold-400 shrink-0 mt-1" />
              <div className="space-y-1">
                <h3 className="font-semibold text-white text-sm">Direct Phone / WhatsApp</h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  +91 98765 43210 / +91 91234 56789
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-navy-800/60 border border-gold-500/20">
              <Mail className="h-6 w-6 text-gold-400 shrink-0 mt-1" />
              <div className="space-y-1">
                <h3 className="font-semibold text-white text-sm">Electronic Mail</h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  concierge@murthyevents.in / consultations@murthyevents.in
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-navy-800/60 border border-gold-500/20">
              <Clock className="h-6 w-6 text-gold-400 shrink-0 mt-1" />
              <div className="space-y-1">
                <h3 className="font-semibold text-white text-sm">Consultation Hours</h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Monday to Sunday: 9:30 AM – 8:30 PM (IST)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          <Card className="bg-navy-800/90 border-gold-500/30 text-white rounded-3xl shadow-2xl p-6 sm:p-10 backdrop-blur">
            {submittedNumber ? (
              <div className="text-center py-12 space-y-4">
                <div className="h-16 w-16 bg-gold-500/20 border border-gold-500/40 rounded-full flex items-center justify-center text-gold-400 mx-auto">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-3xl font-bold text-white">
                  Enquiry Submitted Successfully
                </h3>
                <p className="text-neutral-300 text-sm max-w-md mx-auto font-light">
                  Thank you! Your celebration enquiry has been logged into our CRM with reference:
                </p>
                <div className="inline-block px-5 py-2 rounded-xl bg-gold-500/15 border border-gold-500/40 font-mono text-gold-300 text-lg font-bold">
                  {submittedNumber}
                </div>
                <p className="text-xs text-neutral-400 pt-2">
                  Our wedding director will review your details and reach out within 24 hours.
                </p>
                <Button
                  onClick={() => setSubmittedNumber(null)}
                  variant="outline"
                  className="mt-4 border-gold-500/30 text-gold-300"
                >
                  Submit Another Enquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Submit Event Specifications
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    All enquiries are kept strictly confidential.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                      Your Full Name *
                    </label>
                    <Input
                      placeholder="e.g. Keerthana Rao"
                      error={errors.name?.message}
                      {...register('name')}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                      Mobile Number (10 digits) *
                    </label>
                    <Input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      error={errors.phone?.message}
                      {...register('phone')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                      Email Address (Optional)
                    </label>
                    <Input
                      type="email"
                      placeholder="e.g. keerthana@example.com"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                      Celebration Type *
                    </label>
                    <select
                      className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                      {...register('eventType')}
                    >
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                      Preferred Date *
                    </label>
                    <Input
                      type="date"
                      error={errors.preferredDate?.message}
                      {...register('preferredDate')}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                      Location / City *
                    </label>
                    <Input
                      placeholder="e.g. Hyderabad"
                      error={errors.location?.message}
                      {...register('location')}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                      Approx Guests *
                    </label>
                    <Input
                      placeholder="e.g. 500"
                      error={errors.guestEstimate?.message}
                      {...register('guestEstimate')}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                    Estimated Budget Range *
                  </label>
                  <select
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    {...register('budgetRange')}
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-neutral-300 mb-1.5 block">
                    Special Vision or Requests (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your desired themes, traditions, or venue preferences..."
                    className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    {...register('message')}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 text-base font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting Enquiry...' : 'Submit Celebration Specifications'}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </main>
  );
}
