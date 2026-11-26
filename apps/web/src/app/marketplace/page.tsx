import React from 'react';
import Link from 'next/link';
import { Store, ShoppingBag } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Commercial Marketplace — Murthy Events',
  description: 'Rent and purchase verified event services: Stage decor, Mandaps, Chiavari chairs, Chandeliers, Catering, and AV equipment directly.',
};

const MARKETPLACE_LISTINGS = [
  {
    id: 'mkt-1',
    title: 'Royal Gold Crystal Chandelier (Set of 4)',
    category: 'Stage Lighting & Rentals',
    price: '₹25,000',
    unit: 'per day rental',
    owner: 'Murthy Events Direct',
    desc: 'Grand 12-tier crystal glass chandeliers with dimmable warm tungsten bulbs. Perfect for banquet halls and mandap ceilings.',
  },
  {
    id: 'mkt-2',
    title: 'Victorian Velvet Bridal Couch with Gold Leaf Trim',
    category: 'Furniture & Seating',
    price: '₹18,000',
    unit: 'per day rental',
    owner: 'Royal Furniture Studio (Vendor)',
    desc: 'Luxurious 3-seater emerald & gold velvet sofa engineered for stage photography and royal couple seating.',
  },
  {
    id: 'mkt-3',
    title: 'Artisanal Lotus Brass Diya Stand Pair (6ft)',
    category: 'Traditional Decor',
    price: '₹12,000',
    unit: 'per event rental',
    owner: 'Deccan Heritage Crafts (Vendor)',
    desc: 'Hand-polished heavy brass deepam towers for muhurtham stage sanctification and entrance illumination.',
  },
  {
    id: 'mkt-4',
    title: 'Concert Grade JBL Line-Array Sound Rig & Digital Mixer',
    category: 'Sound & Audio',
    price: '₹45,000',
    unit: 'per day with sound engineer',
    owner: 'Sonic Pro Audio (Vendor)',
    desc: 'High-fidelity audio system for sangeet dance nights, live bands, and clear Vedic mantra distribution.',
  },
  {
    id: 'mkt-5',
    title: 'Cold Pyro Sparkle Machines (Set of 6)',
    category: 'SFX & Effects',
    price: '₹15,000',
    unit: 'per event with operator',
    owner: 'Murthy Events Direct',
    desc: 'Indoor-certified non-hazardous cold spark fountains for cake-cuttings, bridal entries, and sangeet peaks.',
  },
  {
    id: 'mkt-6',
    title: 'Gold Metal Chiavari Banquet Chairs (Lot of 100)',
    category: 'Furniture & Seating',
    price: '₹22,000',
    unit: 'per day rental',
    owner: 'Murthy Events Direct',
    desc: 'Durable gold steel chiavari chairs with plush white leatherette cushions for wedding banquets and receptions.',
  },
];

export default function MarketplacePage() {
  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Header */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs uppercase tracking-widest font-semibold">
            <Store className="h-3.5 w-3.5" />
            <span>Integrated Commercial Marketplace</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Curated Event Products & Rentals
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Browse verified stage items, furniture, audio systems, and decor accessories listed by
            Murthy Events and vetted independent suppliers.
          </p>
        </div>
      </section>

      {/* Product Listings Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MARKETPLACE_LISTINGS.map((item) => (
            <Card
              key={item.id}
              className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1 shadow-2xl flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400 px-2.5 py-1 rounded-md bg-gold-500/15 border border-gold-500/30">
                    {item.category}
                  </span>
                  <span className="text-[11px] text-neutral-400 font-light truncate max-w-[120px]">
                    {item.owner}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-neutral-300 leading-relaxed font-light">
                  {item.desc}
                </p>

                <div className="pt-2">
                  <span className="font-display text-2xl font-bold text-gold-400">
                    {item.price}
                  </span>
                  <span className="text-xs text-neutral-400 ml-1.5 font-light">
                    / {item.unit}
                  </span>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-white/10 mt-4 flex items-center justify-between">
                <Link
                  href="/contact"
                  className="w-full"
                >
                  <Button className="w-full gap-2">
                    <ShoppingBag className="h-4 w-4" />
                    <span>Reserve For Event</span>
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
