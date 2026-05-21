"use client";

import { useRef, useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { KanbanCard as KanbanCardType, KanbanColumn as KanbanColumnType } from "@/lib/types";
import { KanbanCard } from "./KanbanCard";

// デフォルト列のアクセントカラー
const COLUMN_ACCENT: Record<string, { dot: string; ring: string }> = {
  "col-todo":        { dot: "bg-slate-400",   ring: "ring-slate-200"  },
  "col-in-progress": { dot: "bg-indigo-500",  ring: "ring-indigo-200" },
  "col-done":        { dot: "bg-emerald-500", ring: "ring-emerald-200" },
};
const DEFAULT_ACCENT = { dot: "bg-violet-400", ring: "ring-violet-200" };

interface Props {
  column: KanbanColumnType;
  cards: KanbanCardType[];
  onAddCard: () => void;
  onEditCard: (card: KanbanCardType) => void;
  onRename: (title: string) => void;
  onDelete: () => void;
}

export function KanbanColumn({ column, cards, onAddCard, onEditCard, onRename, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const inputRef = useRef<HTMLInputElement>(null);
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  const accent = COLUMN_ACCENT[column.id] ?? DEFAULT_ACCENT;

  function startEdit() {
    setEditTitle(column.title);
    setIsEditing(true);
    setTimeout(() => inputRef.current?.select(), 0);
  }

  function commitEdit() {
    const trimmed = editTitle.trim();
    if (trimmed && trimmed !== column.title) onRename(trimmed);
    setIsEditing(false);
  }

  return (
    <div className="flex flex-col w-64 shrink-0">
      {/* カラムヘッダー */}
      <div className="flex items-center gap-2 mb-2.5 px-0.5">
        <span className={`w-2 h-2 shrink-0 rounded-full ${accent.dot}`} aria-hidden="true" />

        {isEditing ? (
          <input
            ref={inputRef}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setIsEditing(false); }}
            className="flex-1 text-xs font-semibold text-slate-700 bg-white border border-indigo-300 rounded-md px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label="カラム名を編集"
          />
        ) : (
          <button
            onClick={startEdit}
            className="flex-1 text-left text-xs font-semibold text-slate-600 hover:text-slate-900 tracking-wide uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded transition-colors"
            aria-label={`カラム「${column.title}」を編集`}
          >
            {column.title}
          </button>
        )}

        <span className="text-[10px] font-bold text-slate-400 tabular-nums min-w-[16px] text-right">
          {cards.length}
        </span>

        {!column.isDefault && (
          <button
            onClick={onDelete}
            aria-label={`カラム「${column.title}」を削除`}
            className="text-slate-300 hover:text-red-400 p-0.5 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* カードエリア */}
      <div
        ref={setNodeRef}
        className={`flex-1 min-h-32 rounded-2xl p-2 space-y-2 transition-all duration-200 ring-2 ${
          isOver
            ? `bg-indigo-50 ${accent.ring}`
            : "bg-slate-200/40 ring-transparent"
        }`}
      >
        <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <KanbanCard key={card.id} card={card} onClick={() => onEditCard(card)} />
          ))}
        </SortableContext>

        {cards.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center pointer-events-none select-none">
            <div className="w-8 h-8 rounded-full bg-slate-200/60 flex items-center justify-center mb-2" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" />
              </svg>
            </div>
            <p className="text-[11px] text-slate-400">カードなし</p>
          </div>
        )}
      </div>

      {/* カード追加ボタン */}
      <button
        onClick={onAddCard}
        aria-label={`${column.title}にカードを追加`}
        className="mt-1.5 flex items-center gap-1.5 w-full px-2 py-2 text-[11px] font-medium text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 group"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:text-indigo-500 transition-colors" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        カードを追加
      </button>
    </div>
  );
}
