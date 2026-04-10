import type { User } from '@/types';

export interface LoginPayload {
  email: string;
  password: string;
}

/** Payload inside `data` for a successful login. */
export interface LoginSuccessData {
  jwt: string;
  user: User;
}

/** Raw JSON body from POST /auth/login. */
export interface LoginApiResponse {
  message: string;
  data: LoginSuccessData;
  status: number;
}
