import React from 'react';
import Link from 'next/link';
import {
  Paintbrush,
  UtensilsCrossed,
  Camera,
  Video,
  Building,
  Sparkles,
  Music4,
  Lamp,
  Truck,
  Mail,
  Armchair,
  ArrowRight,
} from 'lucide-react';
import { Card } from '@/components/ui/card';

export const metadata = {
  title: 'Our Services — Murthy Events',
  description: 'Full-service event production: Luxury stage design, royal mandaps, gourmet catering, wedding photography, lighting, furniture rentals and entertainment.',
};

const SERVICES = [
  {
    icon: Paintbrush,
    title: 'Decor & Mandap Architecture',
    description: 'Sculpted floral mandaps, thematic entrance tunnels, ceiling drapes, and bespoke stage backdrops.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Gourmet Catering & Banqueting',
    description: 'Vedic traditional South Indian sadhya, royal Awadhi banquets, live culinary stations, and dessert bars.',
  },
  {
    icon: Camera,
    title: 'Candid & Traditional Photography',
    description: 'Master wedding photographers capturing emotive candid moments, pre-wedding couple shoots, and luxury albums.',
  },
  {
    icon: Video,
    title: 'Cinematic Videography & Drone Live-Feeds',
    description: '4K cinema-grade wedding teasers, drone aerial coverage, live LED multicam broadcasting, and same-day edits.',
  },
  {
    icon: Building,
    title: 'Venue Selection & Logistics',
    description: 'Negotiation, booking liaison, and layout blueprinting across premier palaces, convention halls, and resorts.',
  },
  {
    icon: Sparkles,
    title: 'Bridal Styling & Makeup Artists',
    description: 'Celebrity makeup artists, traditional saree draping, mehendi artisans, and groom grooming lounges.',
  },
  {
    icon: Music4,
    title: 'Entertainment & Celebrity Artists',
    description: 'Live symphony orchestras, Sufi singers, Punjabi dhol troupes, celebrity emcees, and festival sound DJs.',
  },
  {
    icon: Lamp,
    title: 'Architectural Lighting & SFX',
    description: 'Computer-controlled beam moving heads, cold-pyro sparkles, heavy fog clouds, and laser mapping shows.',
  },
  {
    icon: Armchair,
    title: 'Luxury Furniture & Props Rental',
    description: 'Gold Chiavari chairs, royal velvet sofas, mirrored banquet tables, chandeliers, and vintage carriages.',
  },
  {
    icon: Truck,
    title: 'Guest Hospitality & Fleet Transport',
    description: 'Airport luxury transfers, chauffeur coordination, vintage bridal cars, and hotel check-in desks.',
  },
  {
    icon: Mail,
    title: 'Digital & Boxed Invitations',
    description: 'Bespoke letterpress wedding invitations, custom animation save-the-dates, and personalized RSVP websites.',
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Header */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Comprehensive Capabilities
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Full-Spectrum Event Services
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Everything you need under one certified roof. Managed with precision, backed by
            reliable vendor contracts and digital transparency.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Card
                key={s.title}
                className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl p-6 hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed font-light">
                    {s.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-xs font-semibold text-gold-400 hover:text-gold-300 gap-1.5 transition-colors"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}
