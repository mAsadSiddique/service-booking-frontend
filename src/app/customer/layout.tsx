'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/shared/Navbar';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const links = [
  { href: '/customer/dashboard', label: '🏠 Dashboard' },
  { href: '/customer/services', label: '🛠️ Services' },
  { href: '/customer/bookings', label: '📋 Bookings' },
];

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) router.push('/login');
      else if (user.role !== 'CUSTOMER') router.push('/employee/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="app-shell flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user || user.role !== 'CUSTOMER') return null;

  return (
    <div className="app-shell">
      <Navbar links={links} />
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
