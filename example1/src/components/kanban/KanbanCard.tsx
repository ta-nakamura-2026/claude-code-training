"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { KanbanCard as KanbanCardType } from "@/lib/types";

const PRIORITY = {
  high:   { bar: "bg-rose-400",    badge: "text-rose-600 bg-rose-50 ring-rose-100",      label: "高" },
  medium: { bar: "bg-amber-400",   badge: "text-amber-600 bg-amber-50 ring-amber-100",   label: "中" },
  low:    { bar: "bg-emerald-400", badge: "text-emerald-600 bg-emerald-50 ring-emerald-100", label: "低" },
};

function formatDue(dueDate: string): { text: string; cls: string } {
  const due   = new Date(dueDate + "T00:00:00");
  const today = new Date(new Date().toDateString());
  const diff  = (due.getTime() - today.getTime()) / 86_400_000;
  const text  = diff === 0 ? "今日" : due.toLocaleDateString("ja-JP", { month: "short", day: "numeric" });
  if (diff < 0)  return { text, cls: "text-rose-500 bg-rose-50 ring-rose-100" };
  if (diff === 0) return { text,  cls: "text-amber-600 bg-amber-50 ring-amber-100" };
  return { text, cls: "text-slate-400 bg-slate-50 ring-slate-100" };
}

interface Props {
  card: KanbanCardType;
  onClick: () => void;
  isDragOverlay?: boolean;
}

export function KanbanCard({ card, onClick, isDragOverlay }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card.id });

  const p   = card.priority ? PRIORITY[card.priority] : null;
  const due = card.dueDate  ? formatDue(card.dueDate)  : null;

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      aria-label={`${card.title}（クリックで編集）`}
      className={[
        "group relative bg-white rounded-xl overflow-hidden cursor-pointer select-none",
        "border border-slate-200/80",
        "shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)]",
        "transition-all duration-150",
        "hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 hover:border-slate-300/60",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-1",
        isDragging && !isDragOverlay ? "opacity-40 scale-[0.97]" : "",
        isDragOverlay ? "shadow-[0_16px_32px_rgba(0,0,0,0.14)] rotate-[1.5deg] scale-[1.03] border-indigo-200" : "",
      ].join(" ")}
    >
      {/* 優先度アクセントバー（左） */}
      {p && (
        <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${p.bar} rounded-l-xl`} aria-hidden="true" />
      )}

      <div className={`py-3 pr-3 ${p ? "pl-4" : "pl-3"}`}>
        {/* タイトル */}
        <p className="text-[13px] font-medium text-slate-800 leading-snug line-clamp-2 group-hover:text-slate-900 transition-colors">
          {card.title}
        </p>

        {/* 説明文 */}
        {card.description && (
          <p className="mt-1 text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
            {card.description}
          </p>
        )}

        {/* フッターバッジ */}
        {(p || due) && (
          <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
            {p && (
              <span className={`inline-flex items-center text-[10px] font-semibold px-1.5 py-0.5 rounded-md ring-1 ${p.badge}`}>
                {p.label}
              </span>
            )}
            {due && (
              <span className={`inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-md ring-1 ${due.cls}`}>
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {due.text}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
