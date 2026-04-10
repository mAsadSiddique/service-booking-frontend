'use client';

import { useMyBookingsQuery } from '@/services/bookings';
import JobCard from '@/components/employee/JobCard';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { RefreshCw } from 'lucide-react';

export default function JobsPage() {
  const { data: jobs = [], isPending: loading, refetch } = useMyBookingsQuery({
    refetchInterval: 15_000,
  });

  const active = jobs.filter((j) =>
    ['CONFIRMED', 'IN_PROGRESS'].includes(j.status),
  );
  const completed = jobs.filter((j) => j.status === 'COMPLETED');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Jobs</h1>
          <p className="mt-1 text-slate-600">
            Manage and update your assigned jobs.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refetch()}
          className="rounded-xl p-2 text-slate-500 transition hover:bg-white/80
            hover:text-indigo-600"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {loading ? (
        <div className="py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : jobs.length === 0 ? (
        <div className="app-card rounded-2xl p-16 text-center">
          <p className="mb-4 text-5xl">🔨</p>
          <p className="text-slate-600">No jobs assigned yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {active.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                🟡 Active Jobs ({active.length})
              </h2>
              <div className="space-y-4">
                {active.map((j) => (
                  <JobCard key={j.id} job={j} />
                ))}
              </div>
            </div>
          )}
          {completed.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                ✅ Completed Jobs ({completed.length})
              </h2>
              <div className="space-y-4">
                {completed.map((j) => (
                  <JobCard key={j.id} job={j} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
