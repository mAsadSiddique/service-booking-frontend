'use client';

import { useMyBookingsQuery } from '@/services/bookings';
import BookingCard from '@/components/customer/BookingCard';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function BookingsPage() {
  const { data: bookings = [], isPending: loading, refetch } =
    useMyBookingsQuery({ refetchInterval: 10_000 });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Bookings</h1>
          <p className="mt-1 text-slate-600">
            Track all your service bookings here.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refetch()}
          className="rounded-xl p-2 text-slate-500 transition hover:bg-white/80
            hover:text-indigo-600"
          title="Refresh"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {loading ? (
        <div className="py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="app-card rounded-2xl p-16 text-center">
          <p className="mb-4 text-5xl">📋</p>
          <p className="mb-4 text-slate-600">No bookings yet.</p>
          <Link
            href="/customer/services"
            className="inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600
              px-6 py-2.5 text-sm font-medium text-white shadow-md shadow-indigo-200/50
              transition hover:shadow-lg"
          >
            Browse Services
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <BookingCard key={b.id} booking={b} />
          ))}
        </div>
      )}
    </div>
  );
}
