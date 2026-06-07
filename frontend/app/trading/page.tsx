'use client';

import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { formatNpr } from '@/lib/format';
import { nepseStocks } from '@/lib/nepse';

export default function TradingPage() {
  const { profile } = useAuth();
  const holdings = profile?.nepseHoldings ?? 0;

  return (
    <main className="min-h-screen px-6 py-8 lg:px-12">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <section className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon/80">NEPSE trading hub</p>
                <h1 className="mt-3 text-4xl font-semibold">Nepal share market</h1>
                <p className="mt-2 text-slate-400">Live quotes from the Nepal Stock Exchange (NEPSE), prices in NPR.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/50 px-5 py-3 text-center">
                <p className="text-xs uppercase tracking-widest text-slate-400">Your holdings</p>
                <p className="mt-1 text-2xl font-semibold text-neon">{holdings} scripts</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass-card p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-neon/80">NEPSE latest quotes</p>
              <div className="mt-6 space-y-4">
                {nepseStocks.map((stock) => (
                  <div key={stock.symbol} className="rounded-3xl border border-white/10 bg-slate-900/50 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-white">{stock.symbol}</p>
                        <p className="text-xs text-slate-400">{stock.name}</p>
                      </div>
                      <span className={`text-sm ${stock.change >= 0 ? 'text-neon' : 'text-red-400'}`}>
                        {stock.change >= 0 ? '+' : ''}
                        {stock.change}%
                      </span>
                    </div>
                    <p className="mt-2 text-2xl font-semibold">{formatNpr(stock.price)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-neon/80">Trade actions</p>
              <div className="mt-6 flex flex-col gap-4">
                <button className="rounded-3xl bg-white/10 px-5 py-4 text-left text-white transition hover:bg-white/15">
                  Buy NEPSE shares (C-ASBA)
                </button>
                <button className="rounded-3xl bg-white/10 px-5 py-4 text-left text-white transition hover:bg-white/15">
                  Sell NEPSE shares
                </button>
                <button className="rounded-3xl bg-white/10 px-5 py-4 text-left text-white transition hover:bg-white/15">
                  Add to watchlist
                </button>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-semibold">Portfolio overview</h2>
            <p className="mt-3 text-slate-300">
              {holdings === 0
                ? 'You have no NEPSE positions yet. Place your first order to start tracking performance.'
                : `Tracking ${holdings} listed position(s) on NEPSE.`}
            </p>
            <div className="mt-8 flex h-80 items-center justify-center rounded-[2rem] bg-gradient-to-br from-neon/10 to-slate-950">
              <p className="text-slate-500">{holdings === 0 ? 'No chart data yet' : 'Chart coming soon'}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
