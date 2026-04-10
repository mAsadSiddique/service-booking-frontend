'use client';

import { useForm } from 'react-hook-form';
import { Service } from '@/types';
import { useCreateBookingMutation } from '@/services/bookings';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { X, Loader2, MapPin, Clock, CalendarDays } from 'lucide-react';
import axios from 'axios';

interface BookingForm {
  date: string;
  time: string;
  address: string;
}

const TIME_SLOTS = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
];

interface Props {
  service: Service;
  onClose: () => void;
}

export default function BookingModal({ service, onClose }: Props) {
  const router = useRouter();
  const today = new Date().toISOString().split('T')[0];
  const { mutateAsync: createBooking, isPending } = useCreateBookingMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingForm>();

  const onSubmit = async (data: BookingForm) => {
    try {
      await createBooking({
        serviceId: service.id,
        date: data.date,
        time: data.time,
        address: data.address,
      });
      toast.success('Booking confirmed! 🎉');
      onClose();
      router.push('/customer/bookings');
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message
        : undefined;
      toast.error(message || 'Booking failed');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4
      backdrop-blur-sm"
    >
      <div
        className="w-full max-w-md space-y-6 rounded-2xl border border-white/80 bg-white/95 p-6
        shadow-2xl shadow-indigo-200/30 ring-1 ring-slate-200/60 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{service.icon}</span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{service.name}</h2>
              <p className="text-sm font-semibold text-indigo-600">
                ${service.price} · {service.duration}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <CalendarDays size={15} className="text-indigo-500" /> Date
            </label>
            <input
              type="date"
              min={today}
              className="app-input"
              {...register('date', { required: 'Please select a date' })}
            />
            {errors.date && (
              <p className="mt-1 text-xs text-rose-600">{errors.date.message}</p>
            )}
          </div>

          <div>
            <label
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <Clock size={15} className="text-indigo-500" /> Time Slot
            </label>
            <select className="app-input" {...register('time', { required: 'Please select a time' })}>
              <option value="">Select a time...</option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {errors.time && (
              <p className="mt-1 text-xs text-rose-600">{errors.time.message}</p>
            )}
          </div>

          <div>
            <label
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <MapPin size={15} className="text-indigo-500" /> Address
            </label>
            <textarea
              rows={3}
              placeholder="Enter your full address..."
              className="app-input resize-none"
              {...register('address', { required: 'Address is required' })}
            />
            {errors.address && (
              <p className="mt-1 text-xs text-rose-600">{errors.address.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl
              bg-gradient-to-r from-indigo-600 to-violet-600 py-3 font-semibold text-white
              shadow-lg shadow-indigo-300/40 transition hover:shadow-xl
              disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Booking...
              </>
            ) : (
              `Confirm Booking — $${service.price}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
