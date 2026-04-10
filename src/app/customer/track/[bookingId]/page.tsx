'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useBookingQuery } from '@/services/bookings';
import { useEmployeeLocationQuery } from '@/services/location';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import dynamic from 'next/dynamic';
import { Navigation, User, MapPin } from 'lucide-react';

const TrackingMap = dynamic(
  () => import('@/components/customer/TrackingMap'),
  { ssr: false, loading: () => <LoadingSpinner /> },
);

export default function TrackingPage() {
  const params = useParams();
  const bookingId = params.bookingId as string;
  const router = useRouter();

  const {
    data: booking,
    isPending: bookingLoading,
    isError: bookingError,
  } = useBookingQuery(bookingId);

  const { data: location } = useEmployeeLocationQuery(booking?.employeeId, {
    refetchInterval: 5000,
    enabled: Boolean(booking?.employeeId),
  });

  useEffect(() => {
    if (bookingError) router.push('/customer/bookings');
  }, [bookingError, router]);

  if (bookingLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Navigation size={24} className="text-indigo-600" />
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Track Employee</h1>
          <p className="mt-0.5 text-sm text-slate-600">
            Live location updates every 5 seconds
          </p>
        </div>
      </div>

      <div
        className="app-card flex flex-wrap items-center gap-4 rounded-2xl p-4"
      >
        {booking?.employee && (
          <div className="flex items-center gap-2 text-slate-700">
            <User size={16} className="text-indigo-600" />
            <span className="font-medium">{booking.employee.name}</span>
          </div>
        )}
        {booking && (
          <div className="flex items-center gap-2 text-slate-700">
            <span className="text-xl">{booking.service.icon}</span>
            <span>{booking.service.name}</span>
          </div>
        )}
        <div className="ml-auto flex items-center gap-2 text-slate-700">
          <MapPin size={16} className="text-emerald-600" />
          <span className="text-sm">
            {booking?.status === 'IN_PROGRESS'
              ? '🟢 Employee is on the way'
              : '✅ Employee has arrived'}
          </span>
        </div>
      </div>

      <div
        className="app-card-solid h-[500px] overflow-hidden rounded-2xl shadow-inner
        ring-1 ring-slate-200/60"
      >
        {location && booking ? (
          <TrackingMap location={location} booking={booking} />
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-slate-500">Waiting for employee location...</p>
          </div>
        )}
      </div>
    </div>
  );
}
