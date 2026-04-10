import { BookingStatus } from '@/types';

const config: Record<BookingStatus, { label: string; className: string }> = {
  PENDING: {
    label: 'Pending',
    className: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200/80',
  },
  CONFIRMED: {
    label: 'Confirmed',
    className: 'bg-sky-50 text-sky-800 ring-1 ring-sky-200/80',
  },
  IN_PROGRESS: {
    label: 'In Progress',
    className: 'bg-amber-50 text-amber-900 ring-1 ring-amber-200/80',
  },
  COMPLETED: {
    label: 'Completed',
    className: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80',
  },
};

export default function StatusBadge({ status }: { status: BookingStatus }) {
  const { label, className } = config[status];
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full
      text-xs font-semibold tracking-wide ${className}`}
    >
      {label}
    </span>
  );
}
