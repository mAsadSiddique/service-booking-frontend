'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useParams, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useBookingQuery } from '@/services/bookings';
import { useMyEmployeeLocationQuery } from '@/services/location';
import { QUERY_KEYS } from '@/utils/enums/queryKeys';
import type { Booking, BookingStatus } from '@/types';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import StatusBadge from '@/components/shared/StatusBadge';
import JobStatusButtons from '@/components/employee/JobStatusButtons';
import LocationPing from '@/components/employee/LocationPing';
import {
  ArrowLeft,
  User,
  MapPin,
  CalendarDays,
  Clock,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';

const TrackingMap = dynamic(
  () => import('@/components/customer/TrackingMap'),
  { ssr: false, loading: () => <LoadingSpinner /> },
);

export default function JobDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: job,
    isPending: loading,
    isError,
  } = useBookingQuery(id);

  const isActive = job?.status === 'IN_PROGRESS';

  const { data: myLocation } = useMyEmployeeLocationQuery({
    refetchInterval: 5000,
    enabled: Boolean(user && isActive),
  });

  useEffect(() => {
    if (isError) router.push('/employee/jobs');
  }, [isError, router]);

  const handleStatusUpdate = (newStatus: BookingStatus) => {
    queryClient.setQueryData<Booking | undefined>(
      [QUERY_KEYS.BOOKING_DETAIL, id],
      (prev) => (prev ? { ...prev, status: newStatus } : prev),
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/employee/jobs"
        className="inline-flex items-center gap-2 text-sm text-slate-600
          transition hover:text-indigo-700"
      >
        <ArrowLeft size={16} /> Back to Jobs
      </Link>

      <div className="app-card rounded-2xl p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{job.service.icon}</span>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {job.service.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">{job.service.description}</p>
              <p className="mt-1 font-semibold text-indigo-600">
                ${job.service.price} · {job.service.duration}
              </p>
            </div>
          </div>
          <StatusBadge status={job.status} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              icon: <User size={16} className="text-indigo-600" />,
              label: 'Customer',
              value: job.customer?.name,
            },
            {
              icon: <CalendarDays size={16} className="text-indigo-600" />,
              label: 'Date',
              value: new Date(job.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              }),
            },
            {
              icon: <Clock size={16} className="text-indigo-600" />,
              label: 'Time',
              value: job.time,
            },
            {
              icon: <Wrench size={16} className="text-indigo-600" />,
              label: 'Duration',
              value: job.service.duration,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3 rounded-xl border border-slate-100
                bg-gradient-to-br from-slate-50/80 to-white p-4"
            >
              <div className="mt-0.5">{item.icon}</div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {item.label}
                </p>
                <p className="mt-0.5 text-sm font-medium text-slate-900">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-4 flex items-start gap-3 rounded-xl border border-slate-100
          bg-gradient-to-br from-slate-50/80 to-white p-4"
        >
          <MapPin size={16} className="mt-0.5 shrink-0 text-indigo-600" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Address
            </p>
            <p className="mt-0.5 text-sm font-medium text-slate-900">{job.address}</p>
          </div>
        </div>
      </div>

      {user && <LocationPing employeeId={user.id} active={isActive} />}

      {isActive && (
        <div
          className="app-card-solid h-[400px] overflow-hidden rounded-2xl shadow-inner
          ring-1 ring-slate-200/60"
        >
          {myLocation ? (
            <TrackingMap
              location={myLocation}
              booking={job}
              isSelfView
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-slate-500">
                Waiting for your first GPS update…
              </p>
            </div>
          )}
        </div>
      )}

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Job Actions</h2>
        <JobStatusButtons
          bookingId={job.id}
          status={job.status}
          onUpdate={handleStatusUpdate}
          paymentStatus={job.payment?.status}
        />
      </div>

      {isActive && (
        <div
          className="flex items-center gap-3 rounded-2xl border border-indigo-200/60
          bg-gradient-to-r from-indigo-50 to-violet-50 p-4 shadow-sm"
        >
          <div className="h-2 w-2 animate-ping rounded-full bg-indigo-500" />
          <p className="text-sm text-indigo-900">
            GPS location is being broadcast to the customer
          </p>
        </div>
      )}
    </div>
  );
}
