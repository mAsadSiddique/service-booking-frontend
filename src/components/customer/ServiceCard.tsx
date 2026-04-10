import { Service } from '@/types';

interface Props {
  service: Service;
  onBook: (service: Service) => void;
}

export default function ServiceCard({ service, onBook }: Props) {
  return (
    <div
      className="app-card app-card-hover group flex flex-col gap-4 p-6
      hover:border-indigo-200/60"
    >
      <div className="text-5xl drop-shadow-sm">{service.icon}</div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-slate-900">{service.name}</h3>
        <p className="mt-1 text-sm text-slate-600">{service.description}</p>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            ${service.price}
          </p>
          <p className="text-xs text-slate-500">{service.duration}</p>
        </div>
        <button
          type="button"
          onClick={() => onBook(service)}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5
            text-sm font-semibold text-white shadow-md shadow-indigo-300/40
            transition hover:shadow-lg hover:shadow-indigo-300/50"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
