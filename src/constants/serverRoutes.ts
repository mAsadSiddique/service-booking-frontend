/**
 * Paths relative to NEXT_PUBLIC_API_URL (includes /api prefix).
 */
export const SERVER_END_POINTS = {
  AUTH_LOGIN: '/auth/login',
  AUTH_SEED: '/auth/seed',

  SERVICES: '/services',

  BOOKINGS: '/bookings',
  BOOKINGS_MY: '/bookings/my',
  bookingById: (id: number | string) => `/bookings/${id}`,
  bookingStatus: (id: number | string) => `/bookings/${id}/status`,
  bookingComplete: (id: number | string) => `/bookings/${id}/complete`,

  paymentCheckout: (bookingId: number | string) =>
    `/payments/${bookingId}/checkout`,
  paymentStatus: (bookingId: number | string) =>
    `/payments/${bookingId}/status`,
  PAYMENTS_MY: '/payments/my',

  LOCATION_UPDATE: '/location/update',
  LOCATION_ME: '/location/me',
  locationByEmployee: (employeeId: number | string) =>
    `/location/${employeeId}`,
} as const;
