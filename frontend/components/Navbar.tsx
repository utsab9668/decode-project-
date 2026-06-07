'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'NEPSE Trading', href: '/trading' },
  { label: 'Expenses', href: '/expenses' },
  { label: 'AI', href: '/ai-assistant' },
];

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="glass-card mb-8 flex flex-wrap items-center justify-between gap-4 p-5">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-neon/90">FinMate · NEPSE</p>
        {user && <p className="mt-1 text-xs text-slate-400">{user.email}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="text-slate-200 transition hover:text-white">
            {item.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={logout}
          className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"
        >
          Log out
        </button>
      </div>
    </nav>
  );
}
