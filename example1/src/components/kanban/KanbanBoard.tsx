"use client";

import { useState } from "react";
import {
  DndContext, DragOverlay, PointerSensor, KeyboardSensor,
  closestCenter, useSensor, useSensors,
  type DragEndEvent, type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useKanban } from "@/hooks/useKanban";
import type { KanbanCard } from "@/lib/types";
import { KanbanColumn } from "./KanbanColumn";
import { KanbanCard as KanbanCardComponent } from "./KanbanCard";
import { CardModal } from "./CardModal";

type ModalState =
  | { mode: "add"; columnId: string }
  | { mode: "edit"; card: KanbanCard };

export function KanbanBoard() {
  const kanban = useKanban();
  const [modal, setModal] = useState<ModalState | null>(null);
  const [activeCard, setActiveCard] = useState<KanbanCard | null>(null);
  const [newColInput, setNewColInput] = useState(false);
  const [newColTitle, setNewColTitle] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragStart({ active }: DragStartEvent) {
    setActiveCard(kanban.cards.find((c) => c.id === String(active.id)) ?? null);
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveCard(null);
    if (!over || active.id === over.id) return;
    const activeId = String(active.id);
    const overId   = String(over.id);
    const dragged  = kanban.cards.find((c) => c.id === activeId);
    if (!dragged) return;
    const isOverColumn = kanban.columns.some((c) => c.id === overId);
    const overCard     = kanban.cards.find((c) => c.id === overId);
    const targetCol    = isOverColumn ? overId : overCard?.columnId;
    if (!targetCol) return;
    if (dragged.columnId === targetCol && !isOverColumn) kanban.reorderCards(activeId, overId);
    else kanban.moveCard(activeId, targetCol, isOverColumn ? null : overId);
  }

  function handleAddColumn() {
    const trimmed = newColTitle.trim();
    if (!trimmed) return;
    kanban.addColumn(trimmed);
    setNewColTitle("");
    setNewColInput(false);
  }

  const totalCards  = kanban.cards.length;
  const doneCards   = kanban.cards.filter((c) => c.columnId === "col-done").length;
  const activeCards = kanban.cards.filter((c) => c.columnId === "col-in-progress").length;
  const overdueCards = kanban.cards.filter((c) => {
    if (!c.dueDate) return false;
    return new Date(c.dueDate) < new Date(new Date().toDateString());
  }).length;
  const progressPct = totalCards > 0 ? Math.round((doneCards / totalCards) * 100) : 0;

  const today = new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric", weekday: "short" });

  if (!kanban.isLoaded) {
    return (
      <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center">
        <div className="w-8 h-8 border-[3px] border-indigo-300 border-t-indigo-600 rounded-full animate-spin" role="status" aria-label="読み込み中" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col">
      {/* アプリバー */}
      <header className="shrink-0 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" aria-hidden="true">
                <rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-800 leading-none">カンバンボード</h1>
              <p className="text-[11px] text-slate-400 mt-0.5">{today}</p>
            </div>
          </div>

          {/* 統計チップ */}
          <div className="flex items-center gap-2">
            {activeCards > 0 && (
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" aria-hidden="true" />
                {activeCards} 件進行中
              </span>
            )}
            {overdueCards > 0 && (
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" aria-hidden="true" />
                {overdueCards} 件期限切れ
              </span>
            )}
            {totalCards > 0 && (
              <span className="flex items-center gap-2 text-[11px] font-medium text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full">
                <span>{doneCards}/{totalCards}</span>
                <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500" style={{ width: `${progressPct}%` }} />
                </div>
                <span className="text-slate-400">{progressPct}%</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* ボード */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <main className="flex-1 px-8 py-6 overflow-x-auto" aria-label="カンバンボード">
          <div className="flex gap-4 items-start min-w-max">
            {kanban.columns.map((col) => (
              <KanbanColumn
                key={col.id}
                column={col}
                cards={kanban.cards.filter((c) => c.columnId === col.id)}
                onAddCard={() => setModal({ mode: "add", columnId: col.id })}
                onEditCard={(card) => setModal({ mode: "edit", card })}
                onRename={(title) => kanban.renameColumn(col.id, title)}
                onDelete={() => kanban.deleteColumn(col.id)}
              />
            ))}

            {/* カラム追加 */}
            <div className="w-64 shrink-0 pt-8">
              {newColInput ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm">
                  <input
                    autoFocus
                    type="text"
                    value={newColTitle}
                    onChange={(e) => setNewColTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddColumn();
                      if (e.key === "Escape") { setNewColInput(false); setNewColTitle(""); }
                    }}
                    placeholder="カラム名..."
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 focus:bg-white transition-all"
                  />
                  <div className="flex gap-2 mt-2">
                    <button onClick={handleAddColumn} className="flex-1 py-1.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">追加</button>
                    <button onClick={() => { setNewColInput(false); setNewColTitle(""); }} className="flex-1 py-1.5 text-xs text-slate-500 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors focus:outline-none">キャンセル</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setNewColInput(true)}
                  aria-label="新しいカラムを追加"
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm text-slate-400 hover:text-indigo-600 border-2 border-dashed border-slate-200 hover:border-indigo-300 rounded-2xl hover:bg-indigo-50/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  カラムを追加
                </button>
              )}
            </div>
          </div>
        </main>

        <DragOverlay dropAnimation={{ duration: 150, easing: "cubic-bezier(0.18, 0.67, 0.6, 1.22)" }}>
          {activeCard && <KanbanCardComponent card={activeCard} onClick={() => {}} isDragOverlay />}
        </DragOverlay>
      </DndContext>

      {/* モーダル */}
      {modal && (
        <CardModal
          card={modal.mode === "edit" ? modal.card : undefined}
          columnTitle={kanban.columns.find((c) => c.id === (modal.mode === "edit" ? modal.card.columnId : modal.columnId))?.title ?? ""}
          onSave={(data) => {
            if (modal.mode === "add") kanban.addCard(modal.columnId, data);
            else kanban.updateCard(modal.card.id, data);
          }}
          onDelete={modal.mode === "edit" ? () => kanban.deleteCard(modal.card.id) : undefined}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
