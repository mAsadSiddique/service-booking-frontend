'use client';

import { Booking } from '@/types';
import StatusBadge from '@/components/shared/StatusBadge';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { getPaddle } from '@/lib/paddle';
import { usePaddleCheckoutMutation } from '@/services/payments';
import { useCompleteBookingMutation } from '@/services/bookings';
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  CreditCard,
  Navigation,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { isAxiosError } from 'axios';

export default function BookingCard({ booking }: { booking: Booking }) {
  const { mutateAsync: createCheckout, isPending: loadingCheckout } =
    usePaddleCheckoutMutation();
  const { mutateAsync: completeBooking, isPending: completing } =
    useCompleteBookingMutation();

  const isUnpaid = booking.payment?.status === 'UNPAID';
  const isPaid = booking.payment?.status === 'PAID';
  const isInProgress = booking.status === 'IN_PROGRESS';
  const isCompleted = booking.status === 'COMPLETED';

  const handlePayNow = async () => {
    try {
      const data = await createCheckout(booking.id);
      const transactionId = data.transactionId;
      if (!transactionId) {
        toast.error('No transaction from server');
        return;
      }

      const paddle = await getPaddle();
      paddle.Checkout.open({
        transactionId,
        settings: {
          displayMode: 'overlay',
          theme: 'light',
          locale: 'en',
          successUrl: `${window.location.origin}/customer/payment/success?bookingId=${booking.id}`,
        },
      });
    } catch (err) {
      const message = isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message
        : undefined;
      toast.error(message || 'Could not open payment');
    }
  };

  const handleMarkComplete = async () => {
    try {
      await completeBooking({ bookingId: booking.id });
      toast.success('Booking marked complete. Thank you!');
    } catch (err) {
      const message = isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message
        : undefined;
      toast.error(message || 'Could not complete booking');
    }
  };

  return (
    <div
      className="app-card space-y-4 p-6 transition hover:border-indigo-200/50
      hover:shadow-xl hover:shadow-indigo-100/40"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{booking.service.icon}</span>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {booking.service.name}
            </h3>
            <p className="text-sm font-medium text-indigo-600">
              ${booking.service.price}
            </p>
          </div>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div className="flex items-center gap-2 text-slate-600">
          <CalendarDays size={14} className="text-indigo-400" />
          {new Date(booking.date).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Clock size={14} className="text-indigo-400" /> {booking.time}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <MapPin size={14} className="text-indigo-400" />
          <span className="truncate">{booking.address}</span>
        </div>
        {booking.employee && (
          <div className="flex items-center gap-2 text-slate-600">
            <User size={14} className="text-indigo-400" /> {booking.employee.name}
          </div>
        )}
      </div>

      {isInProgress && isUnpaid && (
        <div
          className="flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/80 px-4 py-3
          text-sm text-indigo-950"
        >
          When the service is finished, mark the booking complete. You will then be
          able to pay the employee.
        </div>
      )}

      {isCompleted && isUnpaid && (
        <div
          className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3
          text-sm text-amber-950"
        >
          Booking marked complete. Complete payment to release funds to the employee.
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-1">
        {isInProgress && isUnpaid && (
          <button
            type="button"
            onClick={() => void handleMarkComplete()}
            disabled={completing}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600
              px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200/50
              transition hover:shadow-lg disabled:opacity-60"
          >
            {completing ? (
              <>
                <Loader2 size={15} className="animate-spin" /> Saving...
              </>
            ) : (
              <>
                <CheckCircle2 size={15} /> Mark booking complete
              </>
            )}
          </button>
        )}

        {isCompleted && isUnpaid && (
          <button
            type="button"
            onClick={() => void handlePayNow()}
            disabled={loadingCheckout}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500
              px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-200/50
              transition hover:shadow-lg disabled:opacity-60"
          >
            {loadingCheckout ? (
              <>
                <Loader2 size={15} className="animate-spin" /> Opening...
              </>
            ) : (
              <>
                <CreditCard size={15} /> Pay employee — ${booking.payment?.amount}
              </>
            )}
          </button>
        )}

        {isInProgress && booking.employeeId ? (
          <Link
            href={`/customer/track/${booking.id}`}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600
              px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200/50
              transition hover:shadow-lg"
          >
            <Navigation size={15} /> Track Employee
          </Link>
        ) : null}

        {isPaid && (
          <span
            className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50
            px-4 py-2.5 text-sm font-semibold text-emerald-800"
          >
            ✅ Paid
          </span>
        )}
      </div>
    </div>
  );
}
