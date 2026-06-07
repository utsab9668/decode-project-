import Link from 'next/link';

const links = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'NEPSE Trading', href: '/trading' },
  { label: 'Expenses', href: '/expenses' },
  { label: 'AI Assistant', href: '/ai-assistant' },
];

export default function Sidebar() {
  return (
    <aside className="glass-card hidden min-h-[calc(100vh-4rem)] w-72 flex-col gap-4 p-6 lg:flex">
      <div className="mb-8 space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-neon/90">Nepal Stock Exchange</p>
        <h2 className="text-2xl font-semibold">FinMate Control</h2>
      </div>
      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="rounded-2xl px-4 py-3 text-slate-200 transition hover:bg-white/10 hover:text-white">
            {link.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
