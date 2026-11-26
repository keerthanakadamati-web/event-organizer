'use client';

import React from 'react';
import {
  LayoutDashboard,
  Building2,
  PackageCheck,
  ClipboardList,
  CalendarCheck,
  Wallet,
} from 'lucide-react';
import { SidebarNav, type NavItem } from '@/components/layout/SidebarNav';
import { TopBar } from '@/components/layout/TopBar';

const VENDOR_NAV: NavItem[] = [
  { href: '/vendor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/vendor/profile', label: 'Business Profile', icon: Building2 },
  { href: '/vendor/listings', label: 'My Listings', icon: PackageCheck },
  { href: '/vendor/assignments', label: 'Assignments', icon: ClipboardList },
  { href: '/vendor/availability', label: 'Availability', icon: CalendarCheck },
  { href: '/vendor/settlements', label: 'Settlements', icon: Wallet },
];

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-cream-50">
      <div className="hidden md:flex">
        <SidebarNav
          title="Murthy Events"
          subtitle="Vendor Partner"
          items={VENDOR_NAV}
        />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar portalTitle="Vendor Workspace" />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
