import { axios } from '@/config/axios';
import { SERVER_END_POINTS } from '@/constants/serverRoutes';
import { QUERY_KEYS } from '@/utils/enums/queryKeys';
import type { ApiEnvelope } from '@/utils/types';
import { unwrapApiData } from '@/utils/unwrapApiResponse';
import type { Service } from '@/types';
import { useQuery } from '@tanstack/react-query';

export const useServicesListQuery = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.SERVICES_LIST],
    queryFn: () =>
      axios.get<ApiEnvelope<Service[]>>(SERVER_END_POINTS.SERVICES),
    select: (response) => {
      const rows = unwrapApiData(response);
      return Array.isArray(rows) ? rows : [];
    },
    staleTime: 1000 * 60 * 5,
  });
};
