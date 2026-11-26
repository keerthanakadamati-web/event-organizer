import React from 'react';
import Link from 'next/link';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-gold-500/20 bg-navy-900 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/15 border border-gold-500/40 text-gold-400">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-semibold text-white">
                Murthy <span className="text-gold-400">Events</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Crafting bespoke weddings, traditional celebrations, and luxury corporate
              experiences with timeless elegance and seamless execution.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-gold-300">About Us</Link></li>
              <li><Link href="/events" className="hover:text-gold-300">Event Categories</Link></li>
              <li><Link href="/packages" className="hover:text-gold-300">Packages</Link></li>
              <li><Link href="/marketplace" className="hover:text-gold-300">Marketplace</Link></li>
              <li><Link href="/gallery" className="hover:text-gold-300">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Celebrations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/events/weddings" className="hover:text-gold-300">Royal Weddings</Link></li>
              <li><Link href="/events/receptions" className="hover:text-gold-300">Grand Receptions</Link></li>
              <li><Link href="/events/half-saree" className="hover:text-gold-300">Half Saree Functions</Link></li>
              <li><Link href="/events/engagements" className="hover:text-gold-300">Engagements</Link></li>
              <li><Link href="/events/corporate" className="hover:text-gold-300">Corporate Galas</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>Jubilee Hills, Hyderabad, Telangana 500033</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <span>concierge@murthyevents.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Murthy Events. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-gold-300">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gold-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
