import { axios } from '@/config/axios';
import { SERVER_END_POINTS } from '@/constants/serverRoutes';
import { QUERY_KEYS } from '@/utils/enums/queryKeys';
import type { ApiEnvelope } from '@/utils/types';
import { unwrapApiData } from '@/utils/unwrapApiResponse';
import type { EmployeeLocation, UpdateLocationPayload } from '@/types';
import { useMutation, useQuery } from '@tanstack/react-query';

export const useEmployeeLocationQuery = (
  employeeId: number | undefined,
  options?: {
    refetchInterval?: number | false;
    enabled?: boolean;
  },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.EMPLOYEE_LOCATION, employeeId],
    queryFn: () =>
      axios.get<ApiEnvelope<EmployeeLocation>>(
        SERVER_END_POINTS.locationByEmployee(employeeId!),
      ),
    select: (response) => unwrapApiData(response),
    enabled:
      (options?.enabled ?? true) &&
      employeeId !== undefined &&
      Number.isFinite(employeeId),
    refetchInterval: options?.refetchInterval,
  });
};

/** Employee viewing their own stored location (GET /location/me). */
export const useMyEmployeeLocationQuery = (options?: {
  refetchInterval?: number | false;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.EMPLOYEE_MY_LOCATION],
    queryFn: () =>
      axios.get<ApiEnvelope<EmployeeLocation>>(
        SERVER_END_POINTS.LOCATION_ME,
      ),
    select: (response) => unwrapApiData(response),
    enabled: options?.enabled ?? true,
    refetchInterval: options?.refetchInterval,
  });
};

export const useUpdateEmployeeLocationMutation = () => {
  return useMutation({
    mutationFn: (payload: UpdateLocationPayload) =>
      axios.patch<ApiEnvelope<unknown>>(
        SERVER_END_POINTS.LOCATION_UPDATE,
        payload,
      ),
  });
};
