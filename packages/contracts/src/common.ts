// ─── API Response Wrapper ────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: ApiError[];
  meta?: PaginationMeta;
}

export interface ApiError {
  field?: string;
  message: string;
  code?: string;
}

// ─── Pagination ──────────────────────────────────────────────
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginationQuery {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

// ─── Audit ───────────────────────────────────────────────────
export interface AuditEntry {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  beforeSnapshot?: Record<string, unknown>;
  afterSnapshot?: Record<string, unknown>;
  createdAt: string;
}

// ─── Money ───────────────────────────────────────────────────
// All monetary values are in paise (1 INR = 100 paise)
// This prevents floating-point arithmetic issues
export type Paise = number & { readonly __brand: 'Paise' };

export function toPaise(rupees: number): Paise {
  return Math.round(rupees * 100) as Paise;
}

export function toRupees(paise: Paise): number {
  return paise / 100;
}

export function formatINR(paise: Paise): string {
  const rupees = paise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(rupees);
}
