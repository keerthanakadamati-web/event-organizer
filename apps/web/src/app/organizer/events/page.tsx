'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Search, Calendar, MapPin, IndianRupee, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface EventItem {
  id: string;
  code: string;
  title: string;
  customerName: string;
  type: string;
  date: string;
  venue: string;
  budget: string;
  status: 'CONFIRMED' | 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED';
}

const DEFAULT_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    code: 'EVT-2026-001',
    title: 'Dr. Keerthana & Siddharth Royal Wedding',
    customerName: 'Dr. Keerthana Rao',
    type: 'Wedding & Reception',
    date: '2026-12-14',
    venue: 'Taj Falaknuma Palace, Hyderabad',
    budget: '₹35,00,000',
    status: 'CONFIRMED',
  },
  {
    id: 'evt-2',
    code: 'EVT-2026-002',
    title: 'Ananya Varma Half Saree Ceremony',
    customerName: 'Suresh Varma',
    type: 'Half Saree Function',
    date: '2026-11-28',
    venue: 'N Convention, Madhapur',
    budget: '₹8,50,000',
    status: 'PLANNING',
  },
  {
    id: 'evt-3',
    code: 'EVT-2026-003',
    title: 'Naveen & Divya Sangeet & Ring Ceremony',
    customerName: 'Naveen Reddy',
    type: 'Engagement & Sangeet',
    date: '2026-12-04',
    venue: 'Golconda Resorts & Spa',
    budget: '₹14,00,000',
    status: 'IN_PROGRESS',
  },
];

export default function OrganizerEventsListPage() {
  const [events, setEvents] = useState<EventItem[]>(DEFAULT_EVENTS);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('murthy_events_list');
      if (stored) {
        setEvents(JSON.parse(stored));
      }
    } catch {}
  }, []);

  const filtered = events.filter(
    (e) =>
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            Event Management Directory
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Browse, manage, and coordinate all contracted celebration workspaces.
          </p>
        </div>
        <Link href="/organizer/events/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            <span>Create New Celebration</span>
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-neutral-200">
        <Search className="h-4 w-4 text-neutral-400 shrink-0 ml-2" />
        <input
          type="text"
          placeholder="Search by event title, code, client name, or venue..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-sm bg-transparent border-none outline-none text-charcoal-900 placeholder:text-neutral-400"
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((evt) => (
          <Card key={evt.id} className="border-neutral-200 hover:border-gold-400/60 transition-all shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-gold-700 px-2 py-0.5 rounded bg-gold-50 border border-gold-200">
                      {evt.code}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        evt.status === 'CONFIRMED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : evt.status === 'PLANNING'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {evt.status}
                    </span>
                    <span className="text-xs text-neutral-400">
                      Host: <strong>{evt.customerName}</strong>
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-navy-900">
                    {evt.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600">
                    <span>🏷️ {evt.type}</span>
                    <span>📅 Date: {evt.date}</span>
                    <span>📍 Venue: {evt.venue}</span>
                    <span className="font-semibold text-emerald-700">
                      💰 Budget: {evt.budget}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link href={`/organizer/events/${evt.id}`}>
                    <Button size="sm" className="text-xs gap-1.5">
                      <span>Open Workspace</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
