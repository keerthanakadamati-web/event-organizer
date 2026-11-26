import React from 'react';
import Link from 'next/link';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Celebration Packages — Murthy Events',
  description: 'Transparent, all-inclusive luxury celebration packages: Silver Heritage, Gold Royal, and Platinum Imperial.',
};

const PACKAGES = [
  {
    name: 'Silver Heritage Package',
    tagline: 'Ideal for intimate family celebrations and engagements (150-300 Guests)',
    price: '₹4,50,000',
    popular: false,
    features: [
      'Artisanal Entrance Arch with Fresh Floral Torans',
      'Thematic 24ft Backdrop with Warm Ambient Lighting',
      'High-Definition Audio Rig & Microphones',
      'Traditional Brass Oil Lamps & Urli Flower Arrangements',
      '1 Lead Event Coordinator + 3 Floor Operations Staff',
      'Full Photography Coverage (1 Traditional + 1 Candid Photographer)',
      'Digital Save-the-Date & WhatsApp RSVP Design',
    ],
  },
  {
    name: 'Gold Royal Package',
    tagline: 'Our signature full-scale wedding & reception package (400-800 Guests)',
    price: '₹12,50,000',
    popular: true,
    features: [
      'Grand Vedic Mandap or 45ft Panoramic Modern Reception Stage',
      'Complete Intelligent Moving-Head Lighting Rig with Trussing',
      'Concert-Grade Line-Array Sound System with Sound Engineer',
      'Custom Bridal & Groom Entry Concepts with Cold Sparklers & Dry Ice',
      'VIP Hospitality Lounge with Velvet Sofas & Mirrored Coffee Tables',
      'Full Media Team: 2 Candid, 1 Traditional Photographer + 2 4K Cinematographers',
      'Drone Aerial Cinematic Coverage with Same-Day Teaser',
      'Dedicated Senior Event Director + 8-Member Day-Of Management Squad',
      'Interactive Customer Portal Access with Live Schedule & Run-Sheet',
    ],
  },
  {
    name: 'Platinum Imperial Package',
    tagline: 'Bespoke palace weddings & multi-day celebrations (1,000+ Guests)',
    price: '₹28,00,000+',
    popular: false,
    features: [
      'Multi-Day Full Management: Mehendi, Sangeet, Muhurtham & Reception',
      '60ft+ Sculpted Custom Architectural Stage or Palace Mandap Installation',
      'Kinetic LED Ceiling Displays and Synchronized Lighting Shows',
      'Full Artist & Celebrity Entertainment Management (Band + Live Acts)',
      'Airport Concierge, Luxury Chauffeur Fleet & Hotel Check-in Desks',
      'Comprehensive Gourmet Catering Supervision & Menu Curation',
      'Deluxe 4K Multi-Camera Live Broadcast onto Giant Outdoor LED Walls',
      'Executive Leadership Team of 16 Dedicated Coordinators on Duty 24/7',
      'Custom Leather-Bound Archival Photo Albums + Raw 4K Video Deliverables',
    ],
  },
];

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Header */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Transparent Pricing & Inclusions
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Signature Celebration Packages
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Choose from our pre-engineered luxury packages or let us build a customized quotation
            suited exactly to your guest count, venue requirements, and aesthetic vision.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => (
            <Card
              key={pkg.name}
              className={`rounded-2xl flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300 ${
                pkg.popular
                  ? 'bg-navy-800 border-2 border-gold-500 ring-2 ring-gold-500/20 -translate-y-2'
                  : 'bg-navy-800/80 border border-gold-500/20'
              }`}
            >
              <CardContent className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {pkg.popular && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500 text-navy-950 text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Most Popular</span>
                    </div>
                  )}
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      {pkg.name}
                    </h2>
                    <p className="text-xs text-neutral-400 mt-1 font-light">
                      {pkg.tagline}
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="font-display text-3xl font-bold text-gold-400">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-neutral-400 ml-2">est. base starting</span>
                  </div>
                </div>

                <ul className="space-y-3.5 py-4 border-y border-white/10 text-xs sm:text-sm text-neutral-300">
                  {pkg.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                      <span className="font-light">{f}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="block pt-2">
                  <Button
                    className="w-full h-11"
                    variant={pkg.popular ? 'default' : 'outline'}
                  >
                    <span>Request Custom Proposal</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
