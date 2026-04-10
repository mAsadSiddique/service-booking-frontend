import { axios } from '@/config/axios';
import { SERVER_END_POINTS } from '@/constants/serverRoutes';
import { QUERY_KEYS } from '@/utils/enums/queryKeys';
import type { ApiEnvelope } from '@/utils/types';
import { unwrapApiData } from '@/utils/unwrapApiResponse';
import type {
  Booking,
  CreateBookingPayload,
  UpdateBookingStatusPayload,
} from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const useMyBookingsQuery = (options?: {
  refetchInterval?: number | false;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.BOOKINGS_MY],
    queryFn: () =>
      axios.get<ApiEnvelope<Booking[]>>(SERVER_END_POINTS.BOOKINGS_MY),
    select: (response) => {
      const rows = unwrapApiData(response);
      return Array.isArray(rows) ? rows : [];
    },
    refetchInterval: options?.refetchInterval,
    enabled: options?.enabled ?? true,
  });
};

export const useBookingQuery = (
  bookingId: number | string | undefined,
  options?: { enabled?: boolean },
) => {
  const id = bookingId != null && bookingId !== '' ? String(bookingId) : undefined;
  const numericId = id !== undefined ? Number(id) : NaN;
  const valid = Number.isFinite(numericId);

  return useQuery({
    queryKey: [QUERY_KEYS.BOOKING_DETAIL, id],
    queryFn: () =>
      axios.get<ApiEnvelope<Booking>>(
        SERVER_END_POINTS.bookingById(numericId),
      ),
    select: (response) => unwrapApiData(response),
    enabled: (options?.enabled ?? true) && valid,
  });
};

export const useCreateBookingMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateBookingPayload) => {
      const res = await axios.post<ApiEnvelope<Booking>>(
        SERVER_END_POINTS.BOOKINGS,
        payload,
      );
      return unwrapApiData(res);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKINGS_MY] });
    },
  });
};

export const useUpdateBookingStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      payload,
    }: {
      bookingId: number;
      payload: UpdateBookingStatusPayload;
    }) => {
      const res = await axios.patch<ApiEnvelope<Booking>>(
        SERVER_END_POINTS.bookingStatus(bookingId),
        payload,
      );
      return unwrapApiData(res);
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKINGS_MY] });
      void queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.BOOKING_DETAIL, String(variables.bookingId)],
      });
    },
  });
};

/** Customer only: marks booking COMPLETED after payment (PATCH /bookings/:id/complete). */
export const useCompleteBookingMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ bookingId }: { bookingId: number }) => {
      const res = await axios.patch<ApiEnvelope<Booking>>(
        SERVER_END_POINTS.bookingComplete(bookingId),
      );
      return unwrapApiData(res);
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKINGS_MY] });
      void queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.BOOKING_DETAIL, String(variables.bookingId)],
      });
    },
  });
};
