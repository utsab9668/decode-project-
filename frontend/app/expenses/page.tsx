'use client';

import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { formatNpr } from '@/lib/format';

export default function ExpensesPage() {
  const { profile } = useAuth();
  const isEmpty = !profile || profile.netWorth === 0;

  const budgets = isEmpty
    ? [
        { label: 'Housing', amount: formatNpr(0), progress: 0 },
        { label: 'Food', amount: formatNpr(0), progress: 0 },
        { label: 'Transport', amount: formatNpr(0), progress: 0 },
      ]
    : [
        { label: 'Housing', amount: formatNpr(25000), progress: 72 },
        { label: 'Food', amount: formatNpr(8200), progress: 55 },
        { label: 'Transport', amount: formatNpr(4500), progress: 34 },
      ];

  return (
    <main className="min-h-screen px-6 py-8 lg:px-12">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <section className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Expense tracker</p>
                <h1 className="mt-3 text-4xl font-semibold">Budgets & goals (NPR)</h1>
              </div>
              <button className="rounded-3xl bg-neon px-5 py-3 font-semibold text-slate-950 transition hover:brightness-110">
                Add expense
              </button>
            </div>
          </div>

          {isEmpty && (
            <p className="rounded-3xl border border-white/10 bg-slate-900/40 px-6 py-4 text-slate-400">
              No expenses recorded yet. All amounts start at {formatNpr(0)} for new accounts.
            </p>
          )}

          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold">Smart budgets</h2>
            <div className="mt-6 space-y-4">
              {budgets.map((budget) => (
                <div key={budget.label} className="rounded-3xl border border-white/10 bg-slate-900/50 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold">{budget.label}</p>
                    <span className="text-sm text-neon">{budget.amount}</span>
                  </div>
                  <div className="mt-4 h-3 rounded-full bg-white/10">
                    <div className="h-3 rounded-full bg-neon" style={{ width: `${budget.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-semibold">Savings goals</h2>
            <p className="mt-3 text-slate-300">Goals in Nepalese Rupees for Dashain, education, or emergency funds.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/40 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Goal</p>
                <p className="mt-4 text-3xl font-semibold">{formatNpr(profile?.savingsGoal ?? 0)}</p>
                <p className="mt-2 text-slate-400">
                  {isEmpty ? 'Set your first savings target' : 'Emergency fund target'}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-900/40 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Auto categorize</p>
                <p className="mt-4 text-3xl font-semibold">{isEmpty ? 'Off' : 'Enabled'}</p>
                <p className="mt-2 text-slate-400">Nepal-specific merchant tagging when active.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
