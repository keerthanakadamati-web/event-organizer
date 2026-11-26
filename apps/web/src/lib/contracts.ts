import { z } from 'zod';

// ─── User Roles ──────────────────────────────────────────────
export const UserRole = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ORGANIZER: 'ORGANIZER',
  EVENT_MANAGER: 'EVENT_MANAGER',
  FINANCE_STAFF: 'FINANCE_STAFF',
  CATALOGUE_MANAGER: 'CATALOGUE_MANAGER',
  VENDOR: 'VENDOR',
  CUSTOMER: 'CUSTOMER',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const UserRoleValues = Object.values(UserRole) as [UserRole, ...UserRole[]];

// ─── User Status ─────────────────────────────────────────────
export const UserStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED',
  PENDING_VERIFICATION: 'PENDING_VERIFICATION',
} as const;

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];

// ─── Auth DTOs ───────────────────────────────────────────────
export const LoginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type LoginDto = z.infer<typeof LoginSchema>;

export const RegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Valid email is required'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Valid 10-digit Indian mobile number required'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number'),
  role: z.enum([UserRole.CUSTOMER, UserRole.VENDOR]).default(UserRole.CUSTOMER),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Valid email is required'),
});

export type ForgotPasswordDto = z.infer<typeof ForgotPasswordSchema>;

export const ResetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Must contain at least one number'),
});

export type ResetPasswordDto = z.infer<typeof ResetPasswordSchema>;

// ─── Auth Response ───────────────────────────────────────────
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  roles: UserRole[];
  status: UserStatus;
}

export interface AuthResponse {
  user: AuthUser;
  tokens: AuthTokens;
}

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

// ─── Money ───────────────────────────────────────────────────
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
