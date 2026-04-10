import Link from 'next/link';

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-12 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Payment cancelled</h1>
      <p className="mt-3 text-slate-600">
        No charge was made. You can complete payment later from your bookings when
        the job is finished.
      </p>
      <Link
        href="/customer/bookings"
        className="mt-8 inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3
          text-sm font-semibold text-white shadow-md shadow-indigo-200/50"
      >
        Back to bookings
      </Link>
    </div>
  );
}
