interface DataPoint {
  label: string;
  value: number;
}

type ChartVariant = 'line' | 'bar';

interface SpendingChartProps {
  data: DataPoint[];
  variant?: ChartVariant;
}

export function SpendingChart({ data, variant = 'line' }: SpendingChartProps) {
  if (variant === 'bar') return <BarChart data={data} />;
  return <LineChart data={data} />;
}

function LineChart({ data }: { data: DataPoint[] }) {
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const range = max - min || 1;
  const width = 700;
  const height = 200;
  const pad = { top: 20, right: 20, bottom: 30, left: 20 };
  const cw = width - pad.left - pad.right;
  const ch = height - pad.top - pad.bottom;

  const xStep = cw / (data.length - 1);
  const points = data.map((d, i) => ({
    x: pad.left + i * xStep,
    y: pad.top + ch - ((d.value - min) / range) * ch * 0.8 - ch * 0.1,
  }));

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff8a00" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ff8a00" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="chartLineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff8a00" />
          <stop offset="100%" stopColor="#ff54bb" />
        </linearGradient>
      </defs>
      {data.map((d, i) => (
        <text
          key={`l-${i}`}
          x={points[i].x}
          y={height - 4}
          textAnchor="middle"
          fill="currentColor"
          className="text-stone text-[10px] font-sans-serif font-medium"
        >
          {d.label}
        </text>
      ))}
      <path d={areaD} fill="url(#chartGrad)" />
      <path d={pathD} fill="none" stroke="url(#chartLineGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle
          key={`d-${i}`}
          cx={p.x}
          cy={p.y}
          r="3.5"
          fill="#ff8a00"
          stroke="var(--color-pure-white)"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

function BarChart({ data }: { data: DataPoint[] }) {
  const max = Math.max(...data.map(d => d.value), 1);
  const width = 700;
  const height = 200;
  const pad = { top: 10, right: 20, bottom: 30, left: 20 };
  const cw = width - pad.left - pad.right;
  const ch = height - pad.top - pad.bottom;
  const barW = Math.max(6, Math.min(40, (cw / data.length) * 0.6));
  const gap = (cw - barW * data.length) / (data.length + 1);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff54bb" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ff8a00" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {data.map((d, i) => {
        const barH = (d.value / max) * ch;
        const x = pad.left + gap + i * (barW + gap);
        const y = pad.top + ch - barH;
        return (
          <g key={`b-${i}`}>
            <rect x={x} y={y} width={barW} height={barH} rx="3" fill="url(#barGrad)" />
            <text x={x + barW / 2} y={height - 4} textAnchor="middle" fill="currentColor" className="text-stone text-[10px] font-sans-serif font-medium">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
