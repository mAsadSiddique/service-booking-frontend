'use client';

import { useAuth } from '@/context/AuthContext';
import { useMyBookingsQuery } from '@/services/bookings';
import Link from 'next/link';
import StatusBadge from '@/components/shared/StatusBadge';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  ArrowRight,
} from 'lucide-react';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const { data: bookings = [], isPending: loading } = useMyBookingsQuery();

  const stats = [
    {
      label: 'Total Bookings',
      value: bookings.length,
      icon: <CalendarDays size={22} />,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50 ring-indigo-100/80',
    },
    {
      label: 'Active Jobs',
      value: bookings.filter((b) =>
        ['CONFIRMED', 'IN_PROGRESS'].includes(b.status),
      ).length,
      icon: <Clock size={22} />,
      color: 'text-amber-600',
      bg: 'bg-amber-50 ring-amber-100/80',
    },
    {
      label: 'Completed',
      value: bookings.filter((b) => b.status === 'COMPLETED').length,
      icon: <CheckCircle2 size={22} />,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 ring-emerald-100/80',
    },
    {
      label: 'Pending Payment',
      value: bookings.filter(
        (b) => b.status === 'COMPLETED' && b.payment?.status === 'UNPAID',
      ).length,
      icon: <CreditCard size={22} />,
      color: 'text-rose-600',
      bg: 'bg-rose-50 ring-rose-100/80',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome back, {user?.name} 👋
        </h1>
        <p className="mt-1 text-slate-600">
          Here&apos;s an overview of your service bookings.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="app-card flex flex-col gap-3 rounded-2xl p-5"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${s.bg} ${s.color}`}
            >
              {s.icon}
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">{s.value}</p>
              <p className="mt-0.5 text-sm text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/customer/services"
          className="group flex items-center justify-between rounded-2xl bg-gradient-to-br
            from-indigo-600 via-violet-600 to-indigo-700 p-6 text-white shadow-xl
            shadow-indigo-300/40 transition hover:shadow-2xl hover:shadow-indigo-300/50"
        >
          <div>
            <p className="text-lg font-semibold">Book a Service</p>
            <p className="mt-1 text-sm text-indigo-100">
              Browse and book from 6 services
            </p>
          </div>
          <ArrowRight
            size={24}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
        <Link
          href="/customer/bookings"
          className="group app-card flex items-center justify-between rounded-2xl p-6
            transition hover:border-indigo-200/60"
        >
          <div>
            <p className="text-lg font-semibold text-slate-900">My Bookings</p>
            <p className="mt-1 text-sm text-slate-600">
              Track and manage your bookings
            </p>
          </div>
          <ArrowRight
            size={24}
            className="text-indigo-500 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          Recent Bookings
        </h2>
        {loading ? (
          <LoadingSpinner />
        ) : bookings.length === 0 ? (
          <div className="app-card rounded-2xl p-12 text-center">
            <p className="mb-3 text-4xl">📋</p>
            <p className="text-slate-600">No bookings yet.</p>
            <Link
              href="/customer/services"
              className="mt-4 inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600
                px-6 py-2 text-sm font-medium text-white shadow-md shadow-indigo-200/50
                transition hover:shadow-lg"
            >
              Book your first service
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 3).map((b) => (
              <div
                key={b.id}
                className="app-card flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{b.service.icon}</span>
                  <div>
                    <p className="font-medium text-slate-900">{b.service.name}</p>
                    <p className="text-sm text-slate-500">
                      {new Date(b.date).toLocaleDateString()} at {b.time}
                    </p>
                  </div>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
