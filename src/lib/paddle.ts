import {
  initializePaddle,
  type Environments,
  type Paddle,
} from '@paddle/paddle-js';

let paddleInstance: Paddle | null = null;

export async function getPaddle(): Promise<Paddle> {
  if (paddleInstance) return paddleInstance;

  const env =  'sandbox' as Environments;
  const token = 'test_2280ec1f17e8a01c5c372e2a3d6';
  if (!token) {
    throw new Error('NEXT_PUBLIC_PADDLE_CLIENT_TOKEN is not set');
  }

  const instance = await initializePaddle({
    environment: env,
    token,
  });

  if (!instance) {
    throw new Error('Paddle failed to initialize');
  }

  paddleInstance = instance;
  return instance;
}
