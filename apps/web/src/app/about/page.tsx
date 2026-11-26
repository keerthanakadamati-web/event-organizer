import React from 'react';
import Link from 'next/link';
import { Sparkles, Award, ShieldCheck, HeartHandshake, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'About Us — Murthy Events | Luxury Event Architects',
  description: 'Discover the heritage, passion, and perfection behind Murthy Events, South India’s premier luxury wedding and event management company.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Hero Header */}
      <section className="relative py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Our Heritage & Vision
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Architects of Timeless Celebrations
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Founded with a vision to transform milestone moments into unforgettable legacies,
            Murthy Events blends sacred Indian ceremonial traditions with world-class production.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
            The Murthy Standard of Elegance & Precision
          </h2>
          <p className="text-neutral-300 font-light leading-relaxed text-sm sm:text-base">
            Every celebration tells a unique family story. Whether it is a traditional South Indian
            wedding mandap adorned with fresh fragrant jasmine or a lavish international sangeet gala,
            we approach every event as a masterwork of hospitality, aesthetics, and logistics.
          </p>
          <p className="text-neutral-300 font-light leading-relaxed text-sm sm:text-base">
            With over 14 years of dedicated industry leadership and more than 1,200 weddings and
            corporate galas curated, we eliminate the stress of planning through transparent digital tracking
            and white-glove event direction.
          </p>
          <div className="pt-2">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                <span>Speak With Our Concierge</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-navy-800/80 border border-gold-500/20 space-y-3">
            <Award className="h-8 w-8 text-gold-400" />
            <h3 className="font-display text-xl font-semibold text-white">14+ Years</h3>
            <p className="text-xs text-neutral-400">Pioneering royal weddings & celebrations in Hyderabad & across India.</p>
          </div>
          <div className="p-6 rounded-2xl bg-navy-800/80 border border-gold-500/20 space-y-3">
            <Users className="h-8 w-8 text-gold-400" />
            <h3 className="font-display text-xl font-semibold text-white">1,200+ Events</h3>
            <p className="text-xs text-neutral-400">Delivered with precision execution and zero compromises.</p>
          </div>
          <div className="p-6 rounded-2xl bg-navy-800/80 border border-gold-500/20 space-y-3">
            <ShieldCheck className="h-8 w-8 text-gold-400" />
            <h3 className="font-display text-xl font-semibold text-white">100% Curated</h3>
            <p className="text-xs text-neutral-400">Vetted suppliers, contracted deliverables, and transparent pricing.</p>
          </div>
          <div className="p-6 rounded-2xl bg-navy-800/80 border border-gold-500/20 space-y-3">
            <HeartHandshake className="h-8 w-8 text-gold-400" />
            <h3 className="font-display text-xl font-semibold text-white">End-to-End</h3>
            <p className="text-xs text-neutral-400">Decor, venues, catering, logistics, photography, and artists.</p>
          </div>
        </div>
      </section>

      {/* Founder & Team Quote */}
      <section className="py-16 px-6 bg-navy-950/80 border-y border-gold-500/15 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <Sparkles className="h-8 w-8 text-gold-400 mx-auto" />
          <blockquote className="font-display text-2xl sm:text-3xl italic text-neutral-200">
            &ldquo;We don't merely organise functions; we design sacred emotional environments where
            families rejoice and cherished memories are etched forever.&rdquo;
          </blockquote>
          <p className="text-sm uppercase tracking-widest text-gold-400 font-semibold pt-2">
            — The Leadership Team, Murthy Events
          </p>
        </div>
      </section>
    </main>
  );
}
