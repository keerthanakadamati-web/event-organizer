'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Phone,
  Calendar,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  preferredDate: string;
  location: string;
  guestEstimate: string;
  budgetRange: string;
  message?: string;
  createdAt: string;
  status: string;
}

const DEFAULT_LEADS: Lead[] = [
  {
    id: 'ENQ-849201',
    name: 'Dr. Keerthana Rao',
    phone: '9876543210',
    email: 'keerthana.rao@example.com',
    eventType: 'Royal Wedding',
    preferredDate: '2026-12-14',
    location: 'Taj Falaknuma Palace, Hyderabad',
    guestEstimate: '650',
    budgetRange: '₹20,00,000 - ₹50,00,000',
    message: 'Looking for a palatial Vedic mandap with tuberose waterfall chandeliers.',
    createdAt: new Date().toISOString(),
    status: 'NEW',
  },
  {
    id: 'ENQ-712984',
    name: 'Suresh Varma',
    phone: '9848012345',
    email: 'suresh.varma@gmail.com',
    eventType: 'Half Saree / Rithu Kala Function',
    preferredDate: '2026-11-28',
    location: 'N Convention, Madhapur',
    guestEstimate: '350',
    budgetRange: '₹5,00,000 - ₹10,00,000',
    message: 'Need traditional brass lamps and floral swing setup.',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    status: 'CONTACTED',
  },
];

export default function OrganizerLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(DEFAULT_LEADS);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('murthy_events_leads');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Merge stored with defaults without duplicate IDs
          const map = new Map<string, Lead>();
          parsed.forEach((l: Lead) => map.set(l.id, l));
          DEFAULT_LEADS.forEach((l) => {
            if (!map.has(l.id)) map.set(l.id, l);
          });
          setLeads(Array.from(map.values()));
        }
      }
    } catch {}
  }, []);

  const updateStatus = (id: string, newStatus: string) => {
    const updated = leads.map((l) => (l.id === id ? { ...l, status: newStatus } : l));
    setLeads(updated);
    try {
      localStorage.setItem('murthy_events_leads', JSON.stringify(updated));
    } catch {}
  };

  const filtered = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.eventType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-navy-900">
            Enquiries & CRM Pipeline
          </h2>
          <p className="text-sm text-neutral-500 mt-1">
            Real-time pipeline tracking client celebration requests submitted from the public website.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-gold-500 text-navy-950 font-bold px-3 py-1">
            {leads.length} Total Leads
          </Badge>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-neutral-200">
        <Search className="h-4 w-4 text-neutral-400 shrink-0 ml-2" />
        <input
          type="text"
          placeholder="Search leads by name, enquiry reference number, or event type..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-sm bg-transparent border-none outline-none text-charcoal-900 placeholder:text-neutral-400"
        />
      </div>

      {/* Leads Table Card */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map((lead) => (
          <Card key={lead.id} className="border-neutral-200 hover:border-gold-400/60 transition-all shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-gold-600 px-2.5 py-0.5 rounded bg-gold-50 border border-gold-200">
                      {lead.id}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded uppercase ${
                        lead.status === 'NEW'
                          ? 'bg-emerald-100 text-emerald-800'
                          : lead.status === 'CONTACTED'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {lead.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-navy-900">
                    {lead.name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600">
                    <span className="flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-gold-500" />
                      <strong>{lead.eventType}</strong>
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                      Date: {lead.preferredDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                      {lead.location}
                    </span>
                    <span className="flex items-center gap-1">
                      👥 {lead.guestEstimate} Guests
                    </span>
                    <span className="font-semibold text-emerald-700">
                      💰 {lead.budgetRange}
                    </span>
                  </div>

                  {lead.message && (
                    <p className="text-xs text-neutral-500 bg-cream-50 p-3 rounded-lg border border-neutral-100 italic">
                      &ldquo;{lead.message}&rdquo;
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
                  <a
                    href={`tel:${lead.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold-400" />
                    <span>Call {lead.phone}</span>
                  </a>

                  {lead.status === 'NEW' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(lead.id, 'CONTACTED')}
                      className="text-xs h-8"
                    >
                      Mark Contacted
                    </Button>
                  )}

                  {lead.status === 'CONTACTED' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(lead.id, 'QUOTED')}
                      className="text-xs h-8 text-gold-600 border-gold-300"
                    >
                      Mark Quoted
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
