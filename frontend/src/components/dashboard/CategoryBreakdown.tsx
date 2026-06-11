interface CategoryItem {
  name: string;
  amount: number;
  percentage: number;
}

interface CategoryBreakdownProps {
  items: CategoryItem[];
}

export function CategoryBreakdown({ items }: CategoryBreakdownProps) {
  const maxPct = Math.max(...items.map(i => i.percentage), 1);

  return (
    <div className="border border-ash/20 px-8 py-7">
      <span className="text-[11px] font-semibold text-ash uppercase tracking-[0.06em] block mb-6">
        Spending by Category
      </span>
      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.name} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <span className="text-[13px] text-carbon font-normal">{item.name}</span>
              <span className="text-[13px] text-carbon font-light">${item.amount.toFixed(0)}</span>
            </div>
            <div className="h-[2px] bg-ash/10 w-full">
              <div
                className="h-full bg-carbon transition-all duration-500"
                style={{ width: `${(item.percentage / maxPct) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
