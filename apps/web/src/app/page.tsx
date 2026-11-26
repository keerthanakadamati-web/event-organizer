import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  Sparkles,
  Gift,
  Crown,
  Building,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Lazy load 3D canvas so it never blocks page load or mobile devices
const HeroScene3D = dynamic(
  () => import('@/components/3d/HeroScene3D'),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-navy-950/20" />,
  }
);

const CategoryViewer3D = dynamic(
  () => import('@/components/3d/CategoryViewer3D'),
  {
    ssr: false,
    loading: () => (
      <div className="h-44 w-full flex items-center justify-center text-gold-400/40 text-xs">
        Loading 3D Object...
      </div>
    ),
  }
);

const CELEBRATION_CATEGORIES = [
  {
    title: 'Royal Weddings',
    type: 'wedding' as const,
    description: 'Bespoke mandaps, palace florals & sacred ceremonial traditions.',
    link: '/events',
  },
  {
    title: 'Pre-Wedding & Engagements',
    type: 'engagement' as const,
    description: 'Ring ceremonies, sangeet extravaganzas and haldi celebrations.',
    link: '/events',
  },
  {
    title: 'Milestone Celebrations',
    type: 'birthday' as const,
    description: 'Grand birthdays, half saree ceremonies & golden anniversaries.',
    link: '/events',
  },
  {
    title: 'Stage & Production',
    type: 'stage' as const,
    description: 'Architectural lighting, acoustic sound and celebrity entertainment.',
    link: '/events',
  },
];

const STATS = [
  { value: '1,200+', label: 'Events Curated' },
  { value: '98.8%', label: 'Happy Families' },
  { value: '45+', label: 'Artisanal Vendors' },
  { value: '14+', label: 'Years of Mastery' },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-navy-900 text-white overflow-hidden">
      {/* ─── Hero Section with Interactive 3D Canvas ─── */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-center px-6 py-24 md:py-36">
        {/* Dynamic 3D Scene */}
        <HeroScene3D />

        {/* Ambient lighting overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-900/40 to-navy-900 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(196,154,85,0.12),transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400 text-xs tracking-[0.2em] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>South India's Premier Event Architects</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            We Create <span className="text-gold-400 font-normal italic">Moments</span>.<br />
            You Cherish <span className="text-gold-400 font-normal italic">Forever</span>.
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-300 leading-relaxed font-light">
            Murthy Events orchestrates high-end weddings, traditional celebrations, and
            grand cultural festivities with peerless artistry, precision timing, and
            transparent digital management.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto text-base px-8 h-12 shadow-lg shadow-gold-500/20">
                Plan Your Celebration
              </Button>
            </Link>
            <Link href="/events">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-base px-8 h-12 border-gold-500/50 text-gold-300 hover:bg-gold-500/10"
              >
                Explore Portfolios
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Metric Trust Bar ─── */}
      <section className="border-y border-gold-500/20 bg-navy-950/70 backdrop-blur py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-3xl md:text-4xl font-bold text-gold-400">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 3D Interactive Category Discovery ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
            Interactive Experiences
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Signature Celebrations in 3D
          </h2>
          <p className="text-neutral-400 text-sm">
            Rotate and explore our core design themes crafted for unforgettable moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CELEBRATION_CATEGORIES.map((cat) => (
            <Card
              key={cat.title}
              className="bg-navy-800/80 border-gold-500/20 text-white rounded-2xl overflow-hidden hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              <CardContent className="p-5 flex flex-col justify-between h-full">
                {/* 3D Model Canvas per category */}
                <CategoryViewer3D type={cat.type} />

                <div className="space-y-2 mt-4">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed font-light">
                    {cat.description}
                  </p>
                </div>

                <Link
                  href={cat.link}
                  className="mt-5 inline-flex items-center text-xs font-semibold text-gold-400 hover:text-gold-300 gap-1.5 transition-colors"
                >
                  <span>Explore Inclusions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ─── All Experiences Portal Hub ─── */}
      <section className="py-20 px-6 bg-navy-950/60 border-t border-gold-500/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
              Complete Digital Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              One Unified Event Platform
            </h2>
            <p className="text-neutral-400 text-sm">
              Seamlessly connecting celebration hosts, trusted vendors, and master organizers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Host Portal */}
            <div className="p-8 rounded-2xl border border-gold-500/20 bg-navy-900/90 space-y-4 hover:border-gold-500/40 transition-all">
              <div className="h-12 w-12 rounded-xl bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400">
                <Crown className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Celebration Host Portal
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed font-light">
                Track event milestones, review transparent itemized quotations, add verified marketplace services, and access receipts anytime.
              </p>
              <Link href="/customer/dashboard" className="block pt-2">
                <Button variant="outline" className="w-full border-gold-500/40 text-gold-300">
                  Open Host Portal
                </Button>
              </Link>
            </div>

            {/* Organizer Control Centre */}
            <div className="p-8 rounded-2xl border border-gold-500/40 bg-navy-800/90 space-y-4 shadow-xl shadow-gold-500/10">
              <div className="h-12 w-12 rounded-xl bg-gold-500/20 border border-gold-500/50 flex items-center justify-center text-gold-400">
                <Building className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Organizer Studio
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed font-light">
                Complete enterprise suite: CRM lead conversion, multi-function timelines, live financial ledgers, staff rosters, and vendor settlements.
              </p>
              <Link href="/organizer/dashboard" className="block pt-2">
                <Button className="w-full">
                  Access Studio
                </Button>
              </Link>
            </div>

            {/* Vendor Partner Workspace */}
            <div className="p-8 rounded-2xl border border-gold-500/20 bg-navy-900/90 space-y-4 hover:border-gold-500/40 transition-all">
              <div className="h-12 w-12 rounded-xl bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400">
                <Gift className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Vendor Workspace
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed font-light">
                Independent suppliers can list rental decor, photography, catering or entertainment, accept assignments, and reconcile statements.
              </p>
              <Link href="/vendor/dashboard" className="block pt-2">
                <Button variant="outline" className="w-full border-gold-500/40 text-gold-300">
                  Partner Workspace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Ready to Celebrate CTA ─── */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
          Begin Planning With Murthy Events
        </h2>
        <p className="text-neutral-300 text-base max-w-xl mx-auto font-light">
          Experience stress-free wedding and function planning tailored to your family's distinct vision.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Link href="/register">
            <Button size="lg" className="px-10 h-12">
              Create Your Free Account
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
