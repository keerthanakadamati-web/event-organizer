'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Calendar,
  IndianRupee,
  Briefcase,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

const INITIAL_EVENTS: EventItem[] = [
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

export default function OrganizerDashboardPage() {
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [leadCount, setLeadCount] = useState(2);

  useEffect(() => {
    try {
      const storedEvents = localStorage.getItem('murthy_events_list');
      if (storedEvents) {
        setEvents(JSON.parse(storedEvents));
      }
      const storedLeads = localStorage.getItem('murthy_events_leads');
      if (storedLeads) {
        setLeadCount(JSON.parse(storedLeads).length);
      }
    } catch {}
  }, []);

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Organizer Operations Centre
            </h1>
            <Badge className="bg-gold-500/15 text-gold-700 border-gold-300">
              Live Studio
            </Badge>
          </div>
          <p className="text-sm text-neutral-500 mt-1">
            Real-time business performance, client booking workspaces, and vendor reconciliations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/organizer/events/new">
            <Button className="gap-2 shadow-md">
              <Plus className="h-4 w-4" />
              <span>Create New Event</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="border-neutral-200 bg-white">
          <CardContent className="p-4 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              New Leads
            </span>
            <div className="font-display text-2xl font-bold text-navy-900">
              {leadCount}
            </div>
            <Link
              href="/organizer/leads"
              className="text-[11px] text-gold-600 font-medium hover:underline inline-flex items-center gap-0.5"
            >
              <span>View pipeline</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-neutral-200 bg-white">
          <CardContent className="p-4 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Confirmed Events
            </span>
            <div className="font-display text-2xl font-bold text-emerald-700">
              {events.filter((e) => e.status === 'CONFIRMED').length}
            </div>
            <span className="text-[11px] text-neutral-400">Current calendar</span>
          </CardContent>
        </Card>

        <Card className="border-neutral-200 bg-white">
          <CardContent className="p-4 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              In Planning
            </span>
            <div className="font-display text-2xl font-bold text-blue-700">
              {events.filter((e) => e.status === 'PLANNING' || e.status === 'IN_PROGRESS').length}
            </div>
            <span className="text-[11px] text-neutral-400">Active setups</span>
          </CardContent>
        </Card>

        <Card className="border-neutral-200 bg-white">
          <CardContent className="p-4 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Total Contracted
            </span>
            <div className="font-display text-xl sm:text-2xl font-bold text-navy-900">
              ₹57.5L
            </div>
            <span className="text-[11px] text-neutral-400">FY 2026–27</span>
          </CardContent>
        </Card>

        <Card className="border-neutral-200 bg-white">
          <CardContent className="p-4 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Collections
            </span>
            <div className="font-display text-xl sm:text-2xl font-bold text-emerald-600">
              ₹24.0L
            </div>
            <span className="text-[11px] text-emerald-700 font-medium">41.7% received</span>
          </CardContent>
        </Card>

        <Card className="border-neutral-200 bg-white">
          <CardContent className="p-4 space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Est. Gross Margin
            </span>
            <div className="font-display text-xl sm:text-2xl font-bold text-gold-600">
              ₹18.2L
            </div>
            <span className="text-[11px] text-neutral-400">31.6% margin</span>
          </CardContent>
        </Card>
      </div>

      {/* Active Event Projects Workspace */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              Active Event Workspaces
            </h2>
            <p className="text-xs text-neutral-500">
              Track dates, customer budgets, venue clearances, and operational timelines.
            </p>
          </div>
          <Link href="/organizer/events">
            <Button variant="outline" size="sm" className="text-xs">
              View All Events ({events.length})
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {events.map((evt) => (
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
    </div>
  );
}
