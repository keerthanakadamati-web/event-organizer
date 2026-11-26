import React from 'react';
import { Camera, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'Event Gallery — Murthy Events',
  description: 'A visual showcase of luxury weddings, receptions, mandaps, haldi ceremonies, and celebrations orchestrated by Murthy Events.',
};

const GALLERY_ITEMS = [
  {
    title: 'The Golden Lotus Mandap',
    category: 'Wedding',
    venue: 'Taj Falaknuma Palace, Hyderabad',
    date: 'February 2026',
    desc: 'Bespoke hand-carved mandap with 20,000 fresh golden carnations and cascading tuberose.',
    gradient: 'from-amber-700 via-amber-900 to-navy-950',
  },
  {
    title: 'Kinetic Crystal Reception Stage',
    category: 'Reception',
    venue: 'Hitex Exhibition Centre',
    date: 'January 2026',
    desc: 'A 65ft wide stage featuring 120 synchronized kinetic glass orbs and warm filament fixtures.',
    gradient: 'from-blue-900 via-indigo-950 to-navy-950',
  },
  {
    title: 'Heritage Marigold Haldi Carnival',
    category: 'Haldi & Sangeet',
    venue: 'Golconda Resorts & Spa',
    date: 'December 2025',
    desc: 'Carved brass urli pool setup with floral water cannons and vibrant yellow bohemian gazebos.',
    gradient: 'from-yellow-700 via-amber-900 to-navy-950',
  },
  {
    title: 'Royal Half Saree Pavilion',
    category: 'Half Saree',
    venue: 'N Convention, Madhapur',
    date: 'November 2025',
    desc: 'Traditional brass kutthu vilakku lamps, floral swing, and intricate kolam floor patterns.',
    gradient: 'from-rose-900 via-purple-950 to-navy-950',
  },
  {
    title: 'Enchanted Garden Ring Ceremony',
    category: 'Engagement',
    venue: 'ITC Kohenur, Hitec City',
    date: 'October 2025',
    desc: 'White wisteria floral canopies with mirrored aisles and custom couple monogram projections.',
    gradient: 'from-emerald-900 via-teal-950 to-navy-950',
  },
  {
    title: 'Global Tech Leadership Summit Gala',
    category: 'Corporate',
    venue: 'HICC Novotel',
    date: 'September 2025',
    desc: 'P3 curve LED walls, pixel-mapped truss lighting, and red-carpet executive reception suites.',
    gradient: 'from-slate-800 via-slate-900 to-navy-950',
  },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Header */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Visual Portfolio
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Moments Created, Cherished Forever
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Take a visual tour through our recent weddings, ceremonies, and celebratory productions.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_ITEMS.map((item, idx) => (
            <Card
              key={idx}
              className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1 shadow-2xl flex flex-col justify-between"
            >
              {/* Rich Visual Canvas Card */}
              <div
                className={`h-56 w-full bg-gradient-to-br ${item.gradient} flex flex-col justify-between p-6 relative overflow-hidden`}
              >
                <div className="flex justify-between items-start z-10">
                  <span className="px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                    {item.category}
                  </span>
                  <Camera className="h-5 w-5 text-gold-400/80" />
                </div>
                <div className="z-10 text-xs text-neutral-300 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-gold-400" />
                  <span>{item.date}</span>
                </div>
              </div>

              <CardContent className="p-6 space-y-3">
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-gold-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.venue}</span>
                </div>
                <p className="text-xs text-neutral-300 font-light leading-relaxed pt-1">
                  {item.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
