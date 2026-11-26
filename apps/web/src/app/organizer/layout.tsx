'use client';

import React from 'react';
import {
  LayoutDashboard,
  UserPlus,
  Users,
  CalendarDays,
  Store,
  Briefcase,
  FileText,
  CreditCard,
  Receipt,
  Package,
  UserCog,
  BarChart3,
  Image as ImageIcon,
  Settings,
} from 'lucide-react';
import { SidebarNav, type NavItem } from '@/components/layout/SidebarNav';
import { TopBar } from '@/components/layout/TopBar';

const ORGANIZER_NAV: NavItem[] = [
  { href: '/organizer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/organizer/leads', label: 'Leads & CRM', icon: UserPlus },
  { href: '/organizer/customers', label: 'Customers', icon: Users },
  { href: '/organizer/events', label: 'Events', icon: CalendarDays },
  { href: '/organizer/marketplace', label: 'Marketplace', icon: Store },
  { href: '/organizer/vendors', label: 'Vendors', icon: Briefcase },
  { href: '/organizer/quotations', label: 'Quotations', icon: FileText },
  { href: '/organizer/payments', label: 'Payments', icon: CreditCard },
  { href: '/organizer/expenses', label: 'Expenses', icon: Receipt },
  { href: '/organizer/inventory', label: 'Inventory', icon: Package },
  { href: '/organizer/staff', label: 'Staff', icon: UserCog },
  { href: '/organizer/reports', label: 'Reports', icon: BarChart3 },
  { href: '/organizer/gallery', label: 'Gallery', icon: ImageIcon },
  { href: '/organizer/settings', label: 'Settings', icon: Settings },
];

export default function OrganizerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-cream-50">
      <div className="hidden md:flex">
        <SidebarNav
          title="Murthy Events"
          subtitle="Organizer Studio"
          items={ORGANIZER_NAV}
        />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar portalTitle="Organizer Control Centre" />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
