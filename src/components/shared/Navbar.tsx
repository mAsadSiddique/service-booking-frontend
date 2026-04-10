'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavLink {
  href: string;
  label: string;
}

interface Props {
  links: NavLink[];
}

export default function Navbar({ links }: Props) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/60 bg-white/70 shadow-sm shadow-slate-200/40 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <span className="text-2xl drop-shadow-sm">🔧</span>
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text font-bold text-lg tracking-tight text-transparent">
            ServiceBook
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${
                  pathname === link.href
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-300/40'
                    : 'text-slate-600 hover:bg-white/80 hover:text-indigo-700'
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <span className="text-slate-500 text-sm">
            Hi,{' '}
            <span className="font-semibold text-slate-800">{user?.name}</span>
          </span>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 rounded-xl
              text-slate-600 hover:bg-rose-50 hover:text-rose-700
              text-sm transition-colors"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>

        <button
          type="button"
          className="md:hidden text-slate-600 hover:text-indigo-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2 border-t border-slate-200/60 bg-white/90 backdrop-blur-md">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors
                ${
                  pathname === link.href
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 px-4 py-3 rounded-xl
              text-slate-600 hover:bg-rose-50 text-sm text-left"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </nav>
  );
}
