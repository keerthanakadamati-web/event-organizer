import React from 'react';
import Link from 'next/link';
import { Briefcase, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Vendor Partner Directory — Murthy Events',
  description: 'Connect with verified florists, caterers, lighting engineers, photographers and rental vendors vetted by Murthy Events.',
};

const VENDORS = [
  {
    name: 'Deccan Royal Florals',
    category: 'Floral Design & Mandaps',
    rating: '4.9 ★',
    location: 'Banjara Hills, Hyderabad',
    desc: 'Specialists in exotic fresh flower installations, traditional temple garlands, and scented floral water bodies.',
  },
  {
    name: 'Kakatiya Shahi Banquets & Catering',
    category: 'Gourmet Catering',
    rating: '5.0 ★',
    location: 'Jubilee Hills, Hyderabad',
    desc: 'Master chefs curating authentic Telangana & Andhra sadhya, Awadhi dum biryanis, and fusion dessert counters.',
  },
  {
    name: 'Lumière CineWorks Media',
    category: 'Cinematography & Candid Photography',
    rating: '4.9 ★',
    location: 'Madhapur, Hyderabad',
    desc: 'Award-winning wedding cinematographers using cinema-grade RED and Sony FX series with drone aerial licensing.',
  },
  {
    name: 'Deccan Sound & Kinetic Lights',
    category: 'Sound, Trussing & SFX',
    rating: '4.8 ★',
    location: 'Secunderabad',
    desc: 'Audio engineers offering concert line-arrays, beam moving-heads, cold-pyro fountains, and laser staging.',
  },
  {
    name: 'Royal Heritage Furniture Rentals',
    category: 'Props & Luxury Seating',
    rating: '4.9 ★',
    location: 'Gachibowli, Hyderabad',
    desc: 'Supplying gold Chiavari chairs, velvet Victorian bridal sofas, crystal chandeliers, and mirror tables.',
  },
  {
    name: 'Sri Krishna Mangala Vadyam',
    category: 'Traditional Vedic Musicians',
    rating: '5.0 ★',
    location: 'Abids, Hyderabad',
    desc: 'Authentic Nadaswaram, Thavil and Carnatic flute troupes for traditional muhurtham rituals and welcoming guests.',
  },
];

export default function VendorsDirectoryPage() {
  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Header */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs uppercase tracking-widest font-semibold">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Vetted Artisan Network</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Independent Vendor Partner Directory
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Every vendor in our directory has passed strict quality verification, safety audits, and
            agreed to Murthy Events service level agreements.
          </p>
          <div className="pt-2">
            <Link href="/register">
              <Button variant="outline" size="sm" className="border-gold-500/40 text-gold-300">
                Are You a Vendor? Apply to Join Our Network
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Vendors Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {VENDORS.map((v) => (
            <Card
              key={v.name}
              className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1 shadow-2xl flex flex-col justify-between"
            >
              <CardContent className="p-6 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400 px-2.5 py-0.5 rounded-md bg-gold-500/15 border border-gold-500/30">
                      {v.category}
                    </span>
                    <span className="text-xs font-bold text-amber-400">
                      {v.rating}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {v.name}
                  </h3>

                  <p className="text-xs text-neutral-400">
                    📍 {v.location}
                  </p>

                  <p className="text-xs text-neutral-300 font-light leading-relaxed">
                    {v.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verified Partner</span>
                  </div>
                  <Link href="/contact">
                    <Button size="sm" variant="ghost" className="text-gold-400 hover:text-gold-300 p-0 h-auto">
                      Inquire
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
