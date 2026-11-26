import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Event Categories — Murthy Events',
  description: 'Explore the full spectrum of events managed by Murthy Events: Weddings, Receptions, Engagements, Half Saree, Haldi, Birthdays, and Corporate Galas.',
};

export const ALL_EVENT_CATEGORIES = [
  {
    slug: 'weddings',
    title: 'Royal Weddings',
    tagline: 'Grand Mandaps & Sacred Muhurtham Moments',
    description: 'Complete ceremonial design, Vedic mandap architecture, floral canopies, guest hospitality, bridal entries, and seamless day-of management.',
  },
  {
    slug: 'receptions',
    title: 'Wedding Receptions',
    tagline: 'Opulent Stages & Red-Carpet Experiences',
    description: 'Contemporary architectural stages, dynamic LED kinetic lighting, acoustic sound engineering, banquet culinary curation, and grand stage entries.',
  },
  {
    slug: 'engagements',
    title: 'Engagements & Ring Ceremonies',
    tagline: 'Intimate Luxury & Romance in Bloom',
    description: 'Sophisticated botanical backdrops, personalized monogram themes, ring presentation concepts, and ambient acoustic music.',
  },
  {
    slug: 'half-saree',
    title: 'Half Saree & Rithu Kala Ceremonies',
    tagline: 'Honouring Tradition with Regal Finesse',
    description: 'South Indian cultural decor, brass oil lamps, floral rangolis, traditional seating pavilions, and ceremonial video documentation.',
  },
  {
    slug: 'haldi-mehendi-sangeet',
    title: 'Haldi, Mehendi & Sangeet',
    tagline: 'Vibrant Carnivals & Energetic Dance Nights',
    description: 'Marigold floral installations, colorful cabanas, live dhol players, professional DJ rigs, and choreographed dance floor management.',
  },
  {
    slug: 'birthdays',
    title: 'Milestone Birthdays',
    tagline: 'Themed Extravaganzas for All Generations',
    description: 'From 1st birthday fairytale lands to 50th and 60th Shashti Poorthi jubilees with custom cakes, entertainment, and photo setups.',
  },
  {
    slug: 'anniversaries',
    title: 'Anniversary Celebrations',
    tagline: 'Celebrating Decades of Love and Companionship',
    description: 'Silver and golden jubilee celebrations with vow renewals, intimate dining under candlelit chandeliers, and retrospective family films.',
  },
  {
    slug: 'corporate',
    title: 'Corporate Galas & Summits',
    tagline: 'High-Impact Brand Gatherings & Award Nights',
    description: 'Audio-visual stage production, executive conferences, product launches, corporate banquets, and annual celebratory galas.',
  },
  {
    slug: 'other',
    title: 'Cultural & Private Celebrations',
    tagline: 'Housewarmings, Naming Ceremonies & Public Festivals',
    description: 'Griha Pravesham, cradle ceremonies, spiritual satsangs, and public cultural galas executed with reverence and distinction.',
  },
];

export default function EventsCategoryPage() {
  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Header */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Celebration Portfolio
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Curated Event Experiences
          </h1>
          <p className="text-neutral-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            From traditional Vedic rites to lavish global galas, explore our dedicated management
            specialties designed to make every occasion extraordinary.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ALL_EVENT_CATEGORIES.map((cat) => (
            <Card
              key={cat.slug}
              className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <CardContent className="p-7 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gold-400">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {cat.tagline}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-neutral-300 leading-relaxed font-light">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={`/events/${cat.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-gold-400 hover:text-gold-300 gap-1.5 transition-colors"
                  >
                    <span>View Management Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/contact">
                    <Button size="sm" variant="outline" className="border-gold-500/30 text-gold-300">
                      Enquire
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
