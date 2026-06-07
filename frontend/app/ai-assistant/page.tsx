'use client';

import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';

export default function AIAssistantPage() {
  const { profile, isNew } = useAuth();
  const empty = !profile || profile.nepseHoldings === 0;

  return (
    <main className="min-h-screen px-6 py-8 lg:px-12">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <section className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">AI assistant</p>
                <h1 className="mt-3 text-4xl font-semibold">NEPSE-focused financial guidance</h1>
              </div>
              <button className="rounded-3xl bg-neon px-5 py-3 font-semibold text-slate-950 transition hover:brightness-110">
                Ask FinMate
              </button>
            </div>
          </div>

          <div className="glass-card p-8">
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
                <p className="font-semibold text-white">FinBot</p>
                <p className="mt-3 text-slate-300">
                  {isNew || empty
                    ? '"Welcome! Start by exploring NEPSE blue chips like NABIL, NTC, or NHPC. Your portfolio is empty — I can help you build a balanced Nepal equity plan."'
                    : '"Based on your NEPSE holdings, consider diversifying across banking and hydropower sectors while keeping 10–15% in cash for IPO allotments."'}
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
                <p className="font-semibold text-white">You</p>
                <p className="mt-3 text-slate-300">
                  "Which NEPSE sectors are best for long-term investors in Nepal?"
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-semibold">NEPSE recommendations</h2>
            <p className="mt-3 text-slate-300">Suggestions tailored to Nepal&apos;s market structure and your profile.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/40 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Opportunity</p>
                <p className="mt-4 text-3xl font-semibold">Banking sector</p>
                <p className="mt-2 text-slate-400">NABIL, NICL — watch quarterly dividends</p>
              </div>
              <div className="rounded-3xl bg-slate-900/40 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Alert</p>
                <p className="mt-4 text-3xl font-semibold">Hydropower</p>
                <p className="mt-2 text-slate-400">NHPC, HIDCL — monitor monsoon output news</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
