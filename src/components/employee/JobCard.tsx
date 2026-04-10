import { Booking } from '@/types';
import StatusBadge from '@/components/shared/StatusBadge';
import Link from 'next/link';
import { CalendarDays, Clock, MapPin, User, ArrowRight } from 'lucide-react';

export default function JobCard({ job }: { job: Booking }) {
  return (
    <div
      className="app-card space-y-4 p-6 transition hover:border-indigo-200/50
      hover:shadow-xl hover:shadow-indigo-100/40"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{job.service.icon}</span>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {job.service.name}
            </h3>
            <p className="text-sm text-slate-600">{job.service.description}</p>
          </div>
        </div>
        <StatusBadge status={job.status} />
      </div>

      <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div className="flex items-center gap-2 text-slate-600">
          <User size={14} className="text-indigo-500" /> {job.customer?.name}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <CalendarDays size={14} className="text-indigo-500" />
          {new Date(job.date).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Clock size={14} className="text-indigo-500" /> {job.time}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <MapPin size={14} className="text-indigo-500" />
          <span className="truncate">{job.address}</span>
        </div>
      </div>

      <Link
        href={`/employee/jobs/${job.id}`}
        className="flex w-full items-center justify-between rounded-xl border border-slate-200/80
          bg-gradient-to-r from-slate-50 to-white px-4 py-2.5 text-sm font-medium
          text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-700"
      >
        View Details & Update Status
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
