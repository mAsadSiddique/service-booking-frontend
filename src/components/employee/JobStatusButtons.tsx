'use client';

import { useUpdateBookingStatusMutation } from '@/services/bookings';
import toast from 'react-hot-toast';
import type { BookingStatus, PaymentStatus } from '@/types';
import { Loader2, Play, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

interface Props {
  bookingId: number;
  status: BookingStatus;
  onUpdate: (newStatus: BookingStatus) => void;
  paymentStatus?: PaymentStatus;
}

export default function JobStatusButtons({
  bookingId,
  status,
  onUpdate,
  paymentStatus,
}: Props) {
  const { mutateAsync: updateStatus, isPending } =
    useUpdateBookingStatusMutation();

  const startJob = async () => {
    try {
      await updateStatus({
        bookingId,
        payload: { status: 'IN_PROGRESS' },
      });
      onUpdate('IN_PROGRESS');
      toast.success('🚀 Job started!');
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message
        : undefined;
      toast.error(message || 'Update failed');
    }
  };

  if (status === 'COMPLETED') {
    const paid = paymentStatus === 'PAID';
    return (
      <div
        className={`flex items-center gap-3 rounded-2xl border px-6 py-4 shadow-sm ${
          paid
            ? 'border-emerald-200/80 bg-gradient-to-r from-emerald-50 to-teal-50'
            : 'border-amber-200/80 bg-gradient-to-r from-amber-50 to-orange-50/80'
        }`}
      >
        <CheckCircle2
          size={24}
          className={paid ? 'text-emerald-600' : 'text-amber-600'}
        />
        <div>
          <p
            className={`font-semibold ${paid ? 'text-emerald-900' : 'text-amber-950'}`}
          >
            Job completed
          </p>
          <p
            className={`text-sm ${paid ? 'text-emerald-700/90' : 'text-amber-900/90'}`}
          >
            {paid
              ? 'Customer paid — payout recorded'
              : 'Waiting for the customer to pay'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {(status === 'CONFIRMED' || status === 'PENDING') && (
        <button
          type="button"
          onClick={() => void startJob()}
          disabled={isPending}
          className="flex flex-1 items-center justify-center gap-3 rounded-2xl
            bg-gradient-to-r from-amber-500 to-orange-400 py-4 text-lg font-bold text-white
            shadow-lg shadow-amber-200/50 transition hover:shadow-xl
            disabled:opacity-60"
        >
          {isPending ? (
            <Loader2 size={22} className="animate-spin" />
          ) : (
            <Play size={22} />
          )}
          Start Job
        </button>
      )}
      {status === 'IN_PROGRESS' && (
        <div
          className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200
          bg-slate-50 px-5 py-4 text-sm text-slate-700"
        >
          <CheckCircle2 size={22} className="shrink-0 text-indigo-600" />
          <p>
            Only the customer can mark this booking complete when the work is done;
            they pay you after that.
          </p>
        </div>
      )}
    </div>
  );
}
