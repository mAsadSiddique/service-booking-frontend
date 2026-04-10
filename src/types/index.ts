export type Role = 'CUSTOMER' | 'EMPLOYEE';

export type BookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'IN_PROGRESS'
  | 'COMPLETED';

export type PaymentStatus = 'UNPAID' | 'PAID';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: string;
  icon: string;
}

export interface Payment {
  id: number;
  bookingId: number;
  amount: number;
  status: PaymentStatus;
  paidAt: string | null;
  paddleTransactionId: string | null;
}

export interface Booking {
  id: number;
  customerId: number;
  employeeId: number;
  serviceId: number;
  date: string;
  time: string;
  address: string;
  status: BookingStatus;
  createdAt: string;
  service: Service;
  customer?: Omit<User, 'role'>;
  employee?: Omit<User, 'role'>;
  payment?: Payment;
}

export interface EmployeeLocation {
  id: number;
  employeeId: number;
  latitude: number;
  longitude: number;
  updatedAt: string;
  employee: Omit<User, 'role'>;
}

export interface AuthState {
  user: User | null;
  token: string | null;
}

export interface CreateBookingPayload {
  serviceId: number;
  date: string;
  time: string;
  address: string;
}

/** Employee PATCH /bookings/:id/status — only IN_PROGRESS is allowed by the API. */
export interface UpdateBookingStatusPayload {
  status: 'IN_PROGRESS';
}

export interface UpdateLocationPayload {
  latitude: number;
  longitude: number;
}
