/** Standard Nest `SharedService.sendResponse` body shape. */
export interface ApiEnvelope<T> {
  message: string;
  data: T;
  status: number;
}
