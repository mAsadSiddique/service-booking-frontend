'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { usePaymentStatusQuery } from '@/services/payments';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { CheckCircle2 } from 'lucide-react';

function PaymentSuccessInner() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const [timedOut, setTimedOut] = useState(false);

  const { data: payment, isError, isPending, fetchStatus } =
    usePaymentStatusQuery(bookingId);

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 120_000);
    return () => clearTimeout(t);
  }, []);

  if (!bookingId) {
    return (
      <div className="mx-auto max-w-lg space-y-4 text-center">
        <p className="text-slate-600">Missing booking reference.</p>
        <Link
          href="/customer/bookings"
          className="text-indigo-600 underline hover:text-indigo-800"
        >
          Back to bookings
        </Link>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-lg space-y-4 text-center">
        <p className="text-rose-600">Could not load payment status.</p>
        <Link
          href="/customer/bookings"
          className="text-indigo-600 underline hover:text-indigo-800"
        >
          Back to bookings
        </Link>
      </div>
    );
  }

  if (payment?.status === 'PAID') {
    return (
      <div className="mx-auto max-w-lg space-y-6 text-center">
        <div
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full
          bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-200/60"
        >
          <CheckCircle2 size={40} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Payment successful</h1>
        <p className="text-slate-600">
          Payment sent to the employee. You can return to your bookings anytime.
        </p>
        <Link
          href="/customer/bookings"
          className="inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3
            text-sm font-semibold text-white shadow-md shadow-indigo-200/50"
        >
          View my bookings
        </Link>
      </div>
    );
  }

  const stillWaiting =
    isPending || fetchStatus === 'fetching' || payment?.status === 'UNPAID';

  return (
    <div className="mx-auto max-w-lg space-y-6 text-center">
      <LoadingSpinner size="lg" />
      <h1 className="text-xl font-semibold text-slate-900">
        Confirming payment…
      </h1>
      <p className="text-slate-600">
        {stillWaiting
          ? 'Waiting for Paddle to confirm your payment. This usually takes a few seconds.'
          : null}
      </p>
      {timedOut &&
        (payment === undefined || payment.status === 'UNPAID') && (
        <p className="text-sm text-amber-800">
          This is taking longer than usual. Check your bookings — payment may still
          complete in the background.
        </p>
      )}
      <Link
        href="/customer/bookings"
        className="inline-block text-sm text-indigo-600 underline hover:text-indigo-800"
      >
        Back to bookings
      </Link>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <div className="flex justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        }
      >
        <PaymentSuccessInner />
      </Suspense>
    </div>
  );
}
