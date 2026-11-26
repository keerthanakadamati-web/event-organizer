'use client';

import React from 'react';
import {
  LayoutDashboard,
  CalendarHeart,
  FileText,
  CreditCard,
  Store,
} from 'lucide-react';
import { SidebarNav, type NavItem } from '@/components/layout/SidebarNav';
import { TopBar } from '@/components/layout/TopBar';

const CUSTOMER_NAV: NavItem[] = [
  { href: '/customer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/customer/events', label: 'My Events', icon: CalendarHeart },
  { href: '/customer/quotations', label: 'Quotations', icon: FileText },
  { href: '/customer/payments', label: 'Payments', icon: CreditCard },
  { href: '/customer/marketplace', label: 'Marketplace', icon: Store },
];

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-cream-50">
      <div className="hidden md:flex">
        <SidebarNav
          title="Murthy Events"
          subtitle="Celebration Portal"
          items={CUSTOMER_NAV}
        />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar portalTitle="Customer Celebration Portal" />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
