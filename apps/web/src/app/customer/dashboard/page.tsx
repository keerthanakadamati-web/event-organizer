import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CustomerDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-navy-900">
          Your Celebration Portal
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Track your upcoming celebrations, review quotations, add marketplace
          services, and view payment receipts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              My Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-semibold text-navy-900">—</p>
            <p className="mt-1 text-xs text-neutral-400">Available in Phase 6</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              Pending Quotations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-semibold text-navy-900">—</p>
            <p className="mt-1 text-xs text-neutral-400">Available in Phase 6</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              Total Paid
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-semibold text-navy-900">—</p>
            <p className="mt-1 text-xs text-neutral-400">Available in Phase 7</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
