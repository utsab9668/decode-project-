'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const cards = [
  { title: 'Net Worth', href: '/dashboard' },
  { title: 'NEPSE Trading', href: '/trading' },
  { title: 'Expenses', href: '/expenses' },
  { title: 'AI Assistant', href: '/ai-assistant' },
];

export default function HomeCards() {
  return (
    <motion.div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8"
        >
          <h2 className="text-xl font-semibold">{card.title}</h2>
          <p className="mt-3 text-slate-300">Explore {card.title.toLowerCase()} on the Nepal share market.</p>
          <Link href={card.href} className="mt-6 inline-flex items-center text-neon hover:text-white">
            Open <span className="ml-2">→</span>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
