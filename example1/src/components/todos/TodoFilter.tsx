"use client";

export type FilterType = "all" | "active" | "completed";

interface Props {
  current: FilterType;
  counts: { all: number; active: number; completed: number };
  onChange: (filter: FilterType) => void;
}

const FILTERS: { value: FilterType; label: string }[] = [
  { value: "all",       label: "すべて"   },
  { value: "active",    label: "未完了"   },
  { value: "completed", label: "完了済み" },
];

export function TodoFilter({ current, counts, onChange }: Props) {
  return (
    <div role="tablist" aria-label="表示フィルター" className="flex gap-1 mb-5 p-1 bg-slate-100 rounded-xl">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          role="tab"
          aria-selected={current === value}
          onClick={() => onChange(value)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
            current === value
              ? "bg-white text-slate-800 shadow-sm border border-slate-200/80"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          {label}
          <span className={`tabular-nums text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
            current === value
              ? "bg-violet-100 text-violet-600"
              : "bg-slate-200/80 text-slate-400"
          }`}>
            {counts[value]}
          </span>
        </button>
      ))}
    </div>
  );
}
