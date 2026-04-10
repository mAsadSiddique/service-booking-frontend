'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/context/AuthContext';
import { useLoginMutation } from '@/services/auth';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import axios from 'axios';

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  const { login } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const { mutateAsync: loginRequest, isPending } = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await loginRequest(data);
      login(res.jwt, res.user);
      toast.success(`Welcome back, ${res.user.name}!`);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message
        : undefined;
      toast.error(message || 'Invalid email or password');
    }
  };

  const fillDemo = (role: 'customer' | 'employee') => {
    setValue(
      'email',
      role === 'customer' ? 'customer1@demo.com' : 'employee1@demo.com',
    );
    setValue('password', 'password123');
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 text-5xl drop-shadow-sm">🔧</div>
          <h1 className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-3xl font-bold text-transparent">
            ServiceBook
          </h1>
          <p className="mt-2 text-slate-600">Sign in to your account</p>
        </div>

        <div className="mb-6 flex gap-3">
          <button
            type="button"
            onClick={() => fillDemo('customer')}
            className="flex-1 rounded-xl border-2 border-indigo-200 bg-white/80 py-2.5 text-sm
              font-medium text-indigo-700 shadow-sm backdrop-blur-sm transition
              hover:border-indigo-300 hover:bg-indigo-50"
          >
            👤 Demo Customer
          </button>
          <button
            type="button"
            onClick={() => fillDemo('employee')}
            className="flex-1 rounded-xl border-2 border-emerald-200 bg-white/80 py-2.5 text-sm
              font-medium text-emerald-700 shadow-sm backdrop-blur-sm transition
              hover:border-emerald-300 hover:bg-emerald-50"
          >
            👷 Demo Employee
          </button>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="app-card-solid space-y-5 rounded-2xl p-8 shadow-xl shadow-indigo-100/40"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="app-input"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                className="app-input pr-12"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Min 6 characters' },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400
                  transition hover:text-slate-700"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl
              bg-gradient-to-r from-indigo-600 to-violet-600 py-3 font-semibold text-white
              shadow-lg shadow-indigo-300/40 transition hover:shadow-xl
              disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          Demo app — use the buttons above to auto-fill credentials
        </p>
      </div>
    </div>
  );
}
