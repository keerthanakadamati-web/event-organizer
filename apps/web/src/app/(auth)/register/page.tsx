'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  RegisterSchema,
  type RegisterDto,
  UserRole,
} from '@/lib/contracts';
import { useAuthStore } from '@/lib/auth-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser, getDefaultRoute } = useAuthStore();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      role: UserRole.CUSTOMER,
    },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data: RegisterDto) => {
    setServerError(null);
    try {
      const user = await registerUser(data);
      router.push(getDefaultRoute(user.roles));
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setServerError(
        axiosErr?.response?.data?.message || 'Registration failed. Please try again.',
      );
    }
  };

  return (
    <Card className="border-gold-500/20 bg-white/95 shadow-2xl backdrop-blur">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="font-display text-2xl text-navy-900">
          Create Account
        </CardTitle>
        <CardDescription>
          Join as a celebration host or independent vendor partner
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          {serverError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <div className="space-y-2">
            <Label>Account Type</Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setValue('role', UserRole.CUSTOMER)}
                className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                  selectedRole === UserRole.CUSTOMER
                    ? 'border-gold-500 bg-gold-50 text-navy-900 ring-2 ring-gold-500/20'
                    : 'border-neutral-200 bg-white text-neutral-600 hover:bg-cream-50'
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setValue('role', UserRole.VENDOR)}
                className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                  selectedRole === UserRole.VENDOR
                    ? 'border-gold-500 bg-gold-50 text-navy-900 ring-2 ring-gold-500/20'
                    : 'border-neutral-200 bg-white text-neutral-600 hover:bg-cream-50'
                }`}
              >
                Vendor Partner
              </button>
            </div>
          </div>

          <Input
            label="Full Name"
            placeholder="Ananya Sharma"
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="ananya@example.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Mobile Number (10 digits)"
            type="tel"
            placeholder="9876543210"
            error={errors.phone?.message}
            {...register('phone')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Min 8 chars, upper, lower & number"
            error={errors.password?.message}
            {...register('password')}
          />

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </Button>
        </CardContent>
      </form>

      <CardFooter className="justify-center border-t border-neutral-100 pt-5">
        <p className="text-sm text-neutral-600">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-gold-600 hover:text-gold-700"
          >
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
