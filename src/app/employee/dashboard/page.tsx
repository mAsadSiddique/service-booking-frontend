'use client';

import { useAuth } from '@/context/AuthContext';
import { useMyBookingsQuery } from '@/services/bookings';
import Link from 'next/link';
import StatusBadge from '@/components/shared/StatusBadge';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { Briefcase, CheckCircle2, Clock, ArrowRight } from 'lucide-react';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const { data: jobs = [], isPending: loading } = useMyBookingsQuery();

  const stats = [
    {
      label: 'Total Jobs',
      value: jobs.length,
      icon: <Briefcase size={22} />,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50 ring-indigo-100/80',
    },
    {
      label: 'Active',
      value: jobs.filter((j) =>
        ['CONFIRMED', 'IN_PROGRESS'].includes(j.status),
      ).length,
      icon: <Clock size={22} />,
      color: 'text-amber-600',
      bg: 'bg-amber-50 ring-amber-100/80',
    },
    {
      label: 'Completed',
      value: jobs.filter((j) => j.status === 'COMPLETED').length,
      icon: <CheckCircle2 size={22} />,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 ring-emerald-100/80',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome, {user?.name} 👷
        </h1>
        <p className="mt-1 text-slate-600">
          Here&apos;s your job overview for today.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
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

      <Link
        href="/employee/jobs"
        className="group block rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600
          to-indigo-700 p-6 text-white shadow-xl shadow-indigo-300/40 transition
          hover:shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold">View All Jobs</p>
            <p className="mt-1 text-sm text-indigo-100">
              Start your assigned jobs; customers finish and pay
            </p>
          </div>
          <ArrowRight
            size={24}
            className="transition-transform group-hover:translate-x-1"
          />
        </div>
      </Link>

      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">Recent Jobs</h2>
        {loading ? (
          <LoadingSpinner />
        ) : jobs.length === 0 ? (
          <div className="app-card rounded-2xl p-12 text-center">
            <p className="mb-3 text-4xl">🔨</p>
            <p className="text-slate-600">No jobs assigned yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {jobs.slice(0, 3).map((j) => (
              <div
                key={j.id}
                className="app-card flex items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{j.service.icon}</span>
                  <div>
                    <p className="font-medium text-slate-900">{j.service.name}</p>
                    <p className="text-sm text-slate-500">
                      {j.customer?.name} ·{' '}
                      {new Date(j.date).toLocaleDateString()} at {j.time}
                    </p>
                  </div>
                </div>
                <StatusBadge status={j.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
