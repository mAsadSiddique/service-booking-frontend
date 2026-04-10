'use client';

import { useState } from 'react';
import type { Service } from '@/types';
import { useServicesListQuery } from '@/services/catalog';
import ServiceCard from '@/components/customer/ServiceCard';
import BookingModal from '@/components/customer/BookingModal';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function ServicesPage() {
  const { data: services = [], isPending: loading } = useServicesListQuery();
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Our Services</h1>
        <p className="mt-1 text-slate-600">
          Choose a service and book a professional today.
        </p>
      </div>

      {loading ? (
        <div className="py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} onBook={setSelected} />
          ))}
        </div>
      )}

      {selected && (
        <BookingModal service={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
