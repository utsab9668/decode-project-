import './globals.css';
import type { Metadata } from 'next';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
  title: 'FinMate — NEPSE Portfolio',
  description: 'Nepal share market portfolio, expenses, and AI insights in NPR.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-white selection:bg-neon selection:text-slate-950">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
