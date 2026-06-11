interface DonutSlice {
  name: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DonutSlice[];
}

export function DonutChart({ data }: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  if (total === 0) return null;

  const cx = 120;
  const cy = 120;
  const r = 90;
  const ir = 55;
  const circumference = 2 * Math.PI * r;

  let offset = 0;
  const slices = data.map(d => {
    const pct = d.value / total;
    const len = pct * circumference;
    const slice = { ...d, pct, len, offset };
    offset += len;
    return slice;
  });

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56 flex-shrink-0">
        {slices.map((s, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={r - ir}
            strokeDasharray={`${s.len} ${circumference - s.len}`}
            strokeDashoffset={-s.offset}
            transform={`rotate(-90 ${cx} ${cy})`}
            className="transition-all duration-700"
          />
        ))}
        <circle cx={cx} cy={cy} r={ir} fill="var(--color-pure-white)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="currentColor" className="text-ink-black text-[20px] font-extrabold font-sans-serif" dominantBaseline="central">
          ${total.toFixed(0)}
        </text>
        <text x={cx} y={cy + 18} textAnchor="middle" fill="currentColor" className="text-stone text-[11px] font-medium font-sans-serif" dominantBaseline="central">
          total
        </text>
      </svg>
      <div className="flex flex-col gap-2">
        {slices.map(s => (
          <div key={s.name} className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-sm font-semibold text-ink-black font-sans-serif">{s.name}</span>
            <span className="text-sm font-medium text-stone font-sans-serif ml-auto">
              ${s.value.toFixed(0)} ({(s.pct * 100).toFixed(0)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
