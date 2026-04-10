import { axios } from '@/config/axios';
import { SERVER_END_POINTS } from '@/constants/serverRoutes';
import type { LoginApiResponse, LoginPayload } from '@/utils/types';
import { useMutation } from '@tanstack/react-query';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await axios.post<LoginApiResponse>(
        SERVER_END_POINTS.AUTH_LOGIN,
        payload,
      );
      return data.data;
    },
  });
};

export const useSeedMutation = () => {
  return useMutation({
    mutationFn: async () => {
      const { data } = await axios.post<unknown>(SERVER_END_POINTS.AUTH_SEED);
      return data;
    },
  });
};
