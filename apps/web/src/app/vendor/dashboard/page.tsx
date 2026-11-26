import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function VendorDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-navy-900">
          Vendor Partner Workspace
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Manage your catalogue listings, event assignments, availability calendar,
          and settlement statements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              Active Listings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-semibold text-navy-900">—</p>
            <p className="mt-1 text-xs text-neutral-400">Available in Phase 4</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              Assigned Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-semibold text-navy-900">—</p>
            <p className="mt-1 text-xs text-neutral-400">Available in Phase 5</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              Pending Settlements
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
