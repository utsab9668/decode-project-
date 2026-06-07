type ChartWidgetProps = {
  title: string;
  value: string;
  badge: string;
  detail: string;
};

export default function ChartWidget({ title, value, badge, detail }: ChartWidgetProps) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-neon/80">{title}</p>
          <h3 className="mt-2 text-3xl font-semibold text-white">{value}</h3>
        </div>
        <span className="rounded-full bg-neon/10 px-4 py-2 text-sm text-neon">{badge}</span>
      </div>
      <p className="mt-4 text-slate-400">{detail}</p>
      <div className="mt-6 h-28 rounded-3xl bg-gradient-to-br from-neon/15 to-transparent" />
    </div>
  );
}
