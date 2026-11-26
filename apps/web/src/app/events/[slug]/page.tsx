import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface CategoryDetails {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  inclusions: string[];
  recommendedVenues: string[];
}

const DETAILS_MAP: Record<string, CategoryDetails> = {
  weddings: {
    title: 'Royal Wedding Management',
    subtitle: 'Sacred Traditions, Palatial Decor & Flawless Orchestration',
    description: 'We craft royal weddings that honour sacred Indian rituals while providing five-star comfort for your guests. From architectural floral mandaps to personalized bridal entries, our master coordinators manage every moment.',
    highlights: [
      'Artisanal Mandap Architecture with Fresh Exotic Florals',
      'Bride & Groom Grand Entries with Custom SFX & Music',
      'VIP Guest Hospitality, Logistics & Concierge Desks',
      'Sacred Muhurtham Timing Coordination with Vedic Priests',
    ],
    inclusions: [
      'Dedicated Senior Wedding Director & 8-Member Day-Of Coordination Team',
      'Full Sound & Intelligent Lighting Engineering for Muhurtham rituals',
      'Vendor Coordination: Catering, Garland Designers, Musicians & Shahi Band',
      'Real-Time Customer Portal Updates for Run-Sheet and Guest Milestones',
    ],
    recommendedVenues: ['Taj Falaknuma Palace', 'ITC Kohenur', 'Fort Grand', 'Novotel HICC'],
  },
  receptions: {
    title: 'Grand Wedding Receptions',
    subtitle: 'Spectacular Stage Productions & Culinary Galas',
    description: 'Celebrate the newly married couple with red-carpet grandeur. We create panoramic stages with kinetic chandeliers, LED backdrop visuals, and world-class banquet coordination.',
    highlights: [
      'Panoramic 60ft+ Custom Architectural Stage Setups',
      'Dynamic Kinetic Ceiling Lighting & Synchronized Chandelier Shows',
      'Red Carpet Photo Experience & Monogram Photo Booths',
      'Live Orchestra, Symphony or Celebrity DJ Performances',
    ],
    inclusions: [
      'Stage Structural Engineering & Safety Certified Trussing',
      'Guest Seating Layout Management & Table Floral Centerpieces',
      'Banquet Flow Management: Buffet, Live Stations & Welcome Drinks',
      'Stage Photography Lighting Curation for High-Definition Captures',
    ],
    recommendedVenues: ['JRC Convention Centre', 'Hitex Exhibition Centre', 'Anvaya Conventions'],
  },
  engagements: {
    title: 'Engagement & Ring Ceremony Management',
    subtitle: 'Intimate Romance & Romantic Aesthetics',
    description: 'The beginning of your union deserves an unforgettable setting. We curate delicate botanical backdrops, personalized romantic themes, and bespoke ring exchange moments.',
    highlights: [
      'Ethereal Floral Backdrops & Customized Name Monograms',
      'Special Ring Presentation Concepts with Floating Pedestals',
      'Acoustic Strings or Flute Ensembles for Ambient Atmosphere',
      'Personalized Welcome Signage & Memory Walkways',
    ],
    inclusions: [
      'Complete Stage and Ambient Lighting Design',
      'Bridal & Groom Family Hospitality Coordination',
      'High-Resolution Audio for Speeches and Musical Highlights',
      'Professional Photography/Videography Team Liaison',
    ],
    recommendedVenues: ['Taj Krishna', 'Park Hyatt Hyderabad', 'Golconda Resorts'],
  },
  'half-saree': {
    title: 'Half Saree & Rithu Kala Functions',
    subtitle: 'Celebrating Grace, Tradition & Family Heritage',
    description: 'A momentous milestone in South Indian tradition. We design regal setups with traditional brass lamps, floral swings, authentic rangoli paths, and ceremonial seating.',
    highlights: [
      'Regal Floral Jhoola (Swing) Installations for the Young Lady',
      'Traditional South Indian Heritage Elements: Kalasham & Brass Kutthu Vilakku',
      'Customized Color Themes (Kanchipuram Silk & Marigold Harmony)',
      'Grand Traditional Entry with Dhol & Flower Canopies',
    ],
    inclusions: [
      'Full Stage Setup with Floral Backdrop and Brassware Props',
      'Audio System for Traditional Mangala Vadyam & Modern Beats',
      'Return Gift / Thamboolam Distribution Station Organization',
      'Family Group Photo Schedule & Sequence Coordination',
    ],
    recommendedVenues: ['Classic Convention Three', 'Shilpakala Vedika', 'N Convention'],
  },
  'haldi-mehendi-sangeet': {
    title: 'Haldi, Mehendi & Sangeet Extravaganzas',
    subtitle: 'Colors, Laughter, Dhol Beats & High-Energy Nights',
    description: 'Turn pre-wedding rituals into high-energy festivals. From marigold splash pools for Haldi to carnival Mehendi stalls and high-octane Sangeet dance stages.',
    highlights: [
      'Carved Urli Tubs & Flower Shower Setups for Haldi Ceremonies',
      'Boho-Chic Mehendi Lounges with Henna Artist Stations',
      'Concert-Grade Sangeet Stage with High-Definition LED Walls',
      'Choreographed Couple & Family Dance Lighting Transitions',
    ],
    inclusions: [
      'Professional Live Sound, Rigging & Heavy Fog/Cold Pyro SFX',
      'Fun Activity Booths (Bangles, Turbans, Caricatures)',
      'DJ Sound Setup with Verified Club Audio Standards',
      'Choreographer and Audio-Track Cueing Management',
    ],
    recommendedVenues: ['Pragati Resorts', 'Leonia Holistic Destination', 'Alankrita Resort'],
  },
  birthdays: {
    title: 'Milestone Birthday Celebrations',
    subtitle: 'Themed Spectacles for Every Milestone Age',
    description: 'From magical 1st birthday wonderland themes to 50th and 60th Shashti Poorthi milestones, we bring celebrations to life with bespoke themes and engaging entertainment.',
    highlights: [
      'Immersive 3D Prop Theming & Balloon Sculptures',
      'Custom Multi-Tier Designer Cakes & Dessert Tables',
      'Entertainers: Magicians, Illusionists, Emcees & Live Acts',
      'Interactive Game Zones & Keepsake Return Gift Counters',
    ],
    inclusions: [
      'Complete Themed Backdrop and Entrance Arch Design',
      'Lighting and Sound Rigs for Emcees and Dance Floors',
      'Kids Activity Coordinators and Child-Safe Setup Certification',
      'Cake Cutting Ceremony Sequencing and Confetti Blasts',
    ],
    recommendedVenues: ['The Westin Mindspace', 'Avasa Hotel', 'Club Botanika'],
  },
  anniversaries: {
    title: 'Anniversary Celebrations & Jubilees',
    subtitle: 'Honouring Lifelong Love with Sophistication',
    description: 'Whether it is a 25th Silver or 50th Golden Jubilee, we recreate memories with romantic candlelit dining, vow renewal stages, and nostalgic family retrospectives.',
    highlights: [
      'Candlelit Gala Tables with Crystal & Gold Flatware',
      'Surprise Family Tribute Audio-Visual Screenings',
      'Vow Renewal Ceremony Altar with Soft White Florals',
      'Live Saxophone or Vintage Jazz Performance',
    ],
    inclusions: [
      'Full Banquet Flow Management and Seating Arrangements',
      'Custom Memory Gallery with Archival Family Photographs',
      'Champagne / Toast Coordination and Dedicated Service Staff',
      'High-Fidelity Audio Setup for Toasts and Memories',
    ],
    recommendedVenues: ['Taj Falaknuma', 'ITC Kakatiya', 'Radisson Blu Plaza'],
  },
  corporate: {
    title: 'Corporate Events & Annual Galas',
    subtitle: 'Precision Production for Global Brands',
    description: 'Flawlessly planned annual award nights, product launches, executive retreats, and national conventions with strict adherence to brand guidelines and scheduling.',
    highlights: [
      'Pixel-Mapped LED Screen Backdrops & Seamless AV Switching',
      'Executive Registration Desks with Barcode/QR Check-in',
      'Corporate Gifting & Award Trophies Staging',
      'Keynote Audio Rigs with Lapel and Podium Mic Engineering',
    ],
    inclusions: [
      'Comprehensive Technical Run-Sheet & Dedicated Show Director',
      'Stage Lighting Designed for Live Video Broadcast & Webcast',
      'VIP Hospitality, Green Rooms & Stage Management',
      'Post-Event Analytics and Attendance Reconciliation',
    ],
    recommendedVenues: ['HICC Novotel', 'Hyderabad International Trade Expositions', 'Marriott Hotel'],
  },
  other: {
    title: 'Cultural & Private Celebrations',
    subtitle: 'Cradle Ceremonies, Griha Pravesham & Cultural Gatherings',
    description: 'Traditional housewarmings, naming rituals, thread ceremonies, and cultural gatherings organized with authentic Vedic customs and thoughtful family hospitality.',
    highlights: [
      'Sacred Homa Kunda & Vedic Ritual Space Curation',
      'Traditional Brass Urli Floral Arrangements & Mango Leaf Torans',
      'Authentic Banana Leaf Banquet Service Coordination',
      'Customized Cradle / Palanquin Decor for Naming Functions',
    ],
    inclusions: [
      'Pooja Item Sourcing and Setup Coordination with Family Pandits',
      'Micro-Sound Systems for Clear Mantra Chanting & Bhajan Audio',
      'Guest Welcome Station with Chandanam, Kumkum & Rosewater',
      'Efficient Post-Ceremony Clean-Up and Venue Handover',
    ],
    recommendedVenues: ['Private Residences', 'Traditional Kalyana Mandapams', 'Heritage Clubhouses'],
  },
};

export default function CategoryDetailPage({ params }: { params: { slug: string } }) {
  const details = DETAILS_MAP[params.slug];

  if (!details) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-navy-900 text-white">
      {/* Hero */}
      <section className="py-20 px-6 text-center border-b border-gold-500/20 bg-gradient-to-b from-navy-950 to-navy-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <Link
            href="/events"
            className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold hover:text-gold-300 transition-colors inline-block"
          >
            &larr; Back to All Categories
          </Link>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
            {details.title}
          </h1>
          <p className="text-gold-300 text-lg font-light italic">
            {details.subtitle}
          </p>
          <p className="text-neutral-300 text-base max-w-2xl mx-auto font-light leading-relaxed pt-2">
            {details.description}
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                <span>Book This Celebration</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights & Inclusions */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Highlights */}
        <Card className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl shadow-xl">
          <CardContent className="p-8 space-y-6">
            <div className="flex items-center gap-2 text-gold-400">
              <Sparkles className="h-5 w-5" />
              <h2 className="font-display text-2xl font-bold text-white">
                Key Design Highlights
              </h2>
            </div>
            <ul className="space-y-4">
              {details.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-300 text-sm leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Inclusions */}
        <Card className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl shadow-xl">
          <CardContent className="p-8 space-y-6">
            <div className="flex items-center gap-2 text-gold-400">
              <CheckCircle2 className="h-5 w-5" />
              <h2 className="font-display text-2xl font-bold text-white">
                Management Inclusions
              </h2>
            </div>
            <ul className="space-y-4">
              {details.inclusions.map((inc, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-300 text-sm leading-relaxed">
                  <span className="h-2 w-2 rounded-full bg-gold-400 shrink-0 mt-2" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Recommended Venues */}
      <section className="py-16 px-6 bg-navy-950/70 border-t border-gold-500/15">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="font-display text-2xl font-bold text-white">
            Recommended Venues & Partnerships
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {details.recommendedVenues.map((venue) => (
              <span
                key={venue}
                className="px-4 py-2 rounded-xl bg-navy-900 border border-gold-500/30 text-gold-300 text-xs font-medium"
              >
                {venue}
              </span>
            ))}
          </div>
          <p className="text-xs text-neutral-400">
            Our organizers have established vendor protocols and electrical clearance with leading luxury banquet resorts across South India.
          </p>
        </div>
      </section>
    </main>
  );
}
