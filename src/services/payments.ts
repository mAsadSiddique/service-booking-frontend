import type { AxiosResponse } from 'axios';
import { axios } from '@/config/axios';
import { SERVER_END_POINTS } from '@/constants/serverRoutes';
import { QUERY_KEYS } from '@/utils/enums/queryKeys';
import type { ApiEnvelope } from '@/utils/types';
import { unwrapApiData } from '@/utils/unwrapApiResponse';
import type { Payment } from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export interface PaddleCheckoutResponse {
  transactionId: string;
  checkoutUrl?: string | null;
}

function isApiEnvelope<T>(value: unknown): value is ApiEnvelope<T> {
  return (
    value !== null &&
    typeof value === 'object' &&
    'message' in value &&
    'data' in value &&
    'status' in value
  );
}

function extractPaymentList(res: AxiosResponse<unknown>): Payment[] {
  const body = res.data;
  if (Array.isArray(body)) return body as Payment[];
  if (isApiEnvelope<Payment[]>(body)) return unwrapApiData(res as AxiosResponse<ApiEnvelope<Payment[]>>);
  return [];
}

function extractPayment(res: AxiosResponse<unknown>): Payment {
  const body = res.data;
  if (isApiEnvelope<Payment>(body)) {
    return unwrapApiData(res as AxiosResponse<ApiEnvelope<Payment>>);
  }
  return body as Payment;
}

export const useMyPaymentsQuery = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PAYMENTS_MY],
    queryFn: async () => {
      const res = await axios.get<unknown>(SERVER_END_POINTS.PAYMENTS_MY);
      return extractPaymentList(res);
    },
    enabled: options?.enabled ?? true,
  });
};

/** Backend returns a plain body (not ApiEnvelope) for checkout. */
export const usePaddleCheckoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bookingId: number) => {
      const { data } = await axios.post<PaddleCheckoutResponse>(
        SERVER_END_POINTS.paymentCheckout(bookingId),
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BOOKINGS_MY] });
    },
  });
};

export const usePaymentStatusQuery = (
  bookingId: string | null,
  options?: { enabled?: boolean },
) => {
  const idNum = bookingId != null ? Number(bookingId) : NaN;
  const valid = Number.isFinite(idNum);

  return useQuery({
    queryKey: [QUERY_KEYS.PAYMENT_STATUS, bookingId],
    queryFn: async () => {
      const res = await axios.get<unknown>(
        SERVER_END_POINTS.paymentStatus(idNum),
      );
      return extractPayment(res);
    },
    enabled: (options?.enabled ?? true) && valid,
    refetchInterval: (query) =>
      query.state.data?.status === 'PAID' ? false : 2000,
  });
};
