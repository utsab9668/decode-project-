'use client';

import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import ChartWidget from '@/components/ChartWidget';
import { useAuth } from '@/context/AuthContext';
import { formatNpr, formatPercent } from '@/lib/format';

export default function DashboardPage() {
  const { user, profile, isNew, loading } = useAuth();

  if (loading || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-slate-400">Loading your portfolio…</p>
      </main>
    );
  }

  const metrics = [
    {
      title: 'Net worth',
      value: formatNpr(profile.netWorth),
      badge: profile.netWorth === 0 ? 'Start' : formatPercent(12.4),
      detail:
        profile.netWorth === 0
          ? 'Add NEPSE holdings to build your net worth.'
          : 'Projected growth based on your NEPSE portfolio and savings.',
    },
    {
      title: 'Monthly savings',
      value: formatNpr(profile.monthlySavings),
      badge: profile.monthlySavings === 0 ? '—' : formatPercent(6.7),
      detail:
        profile.monthlySavings === 0
          ? 'Set a savings goal to track monthly progress.'
          : 'Auto-budget savings and cashflow monitoring.',
    },
    {
      title: 'Expense health',
      value: profile.expenseHealth === 0 ? '0%' : `${profile.expenseHealth}%`,
      badge: profile.expenseHealth === 0 ? 'New' : 'Good',
      detail:
        profile.expenseHealth === 0
          ? 'Log expenses to see your spending health score.'
          : 'Personal spending is within optimized targets.',
    },
    {
      title: 'NEPSE holdings',
      value: String(profile.nepseHoldings),
      badge: profile.nepseHoldings === 0 ? 'Empty' : 'Active',
      detail:
        profile.nepseHoldings === 0
          ? 'No listed shares yet — trade on NEPSE to get started.'
          : 'Listed companies in your Nepal portfolio.',
    },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(50,227,255,0.1),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(140,63,255,0.12),transparent_32%)] px-6 py-8 lg:px-12">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <section className="space-y-8">
          {isNew && (
            <div className="rounded-3xl border border-neon/30 bg-neon/10 p-6">
              <p className="font-semibold text-neon">Welcome to FinMate, {user?.name}!</p>
              <p className="mt-2 text-slate-300">
                Your NEPSE portfolio starts at zero. Add shares, expenses, and savings goals to see your dashboard
                update in NPR.
              </p>
            </div>
          )}

          <div className="glass-card p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">NEPSE · Welcome back</p>
                <h1 className="mt-3 text-4xl font-semibold">
                  {user?.name ? `${user.name}'s` : 'Your'} financial command center
                </h1>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {metrics.map((metric) => (
              <ChartWidget key={metric.title} {...metric} />
            ))}
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-semibold">Expense analytics</h2>
            <p className="mt-3 text-slate-300">Spending categories and budgets in Nepalese Rupees (NPR).</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/40 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Top category</p>
                <p className="mt-4 text-3xl font-semibold">—</p>
                <p className="mt-2 text-slate-400">{formatNpr(0)} this month</p>
              </div>
              <div className="rounded-3xl bg-slate-900/40 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Savings goal</p>
                <p className="mt-4 text-3xl font-semibold">{formatNpr(profile.savingsGoal)}</p>
                <p className="mt-2 text-slate-400">
                  {profile.savingsGoal === 0 ? 'Set a goal on the Expenses page' : 'Target for this fiscal year'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
