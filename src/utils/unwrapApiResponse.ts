import type { AxiosResponse } from 'axios';
import type { ApiEnvelope } from '@/utils/types';

export function unwrapApiData<T>(
  response: AxiosResponse<ApiEnvelope<T>>,
): T {
  return response.data.data;
}
