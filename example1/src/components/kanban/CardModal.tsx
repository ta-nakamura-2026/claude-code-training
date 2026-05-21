"use client";

import { useEffect, useRef, useState } from "react";
import type { CardFormData } from "@/hooks/useKanban";
import type { KanbanCard, Priority } from "@/lib/types";

const PRIORITY_OPTIONS: { value: Priority; label: string; dot: string; active: string }[] = [
  { value: "high",   label: "高",  dot: "bg-rose-400",    active: "border-rose-300 bg-rose-50 text-rose-700 ring-rose-200"      },
  { value: "medium", label: "中",  dot: "bg-amber-400",   active: "border-amber-300 bg-amber-50 text-amber-700 ring-amber-200"  },
  { value: "low",    label: "低",  dot: "bg-emerald-400", active: "border-emerald-300 bg-emerald-50 text-emerald-700 ring-emerald-200" },
];

interface Props {
  card?: KanbanCard;
  columnTitle: string;
  onSave: (data: CardFormData) => void;
  onDelete?: () => void;
  onClose: () => void;
}

export function CardModal({ card, columnTitle, onSave, onDelete, onClose }: Props) {
  const isEdit = !!card;
  const [title, setTitle]         = useState(card?.title ?? "");
  const [description, setDesc]    = useState(card?.description ?? "");
  const [priority, setPriority]   = useState<Priority | undefined>(card?.priority);
  const [dueDate, setDueDate]     = useState(card?.dueDate ?? "");
  const [titleError, setTitleError] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => { titleRef.current?.focus(); }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleSave() {
    const trimmed = title.trim();
    if (!trimmed) { setTitleError("タイトルを入力してください"); return; }
    onSave({ title: trimmed, description: description.trim() || undefined, priority, dueDate: dueDate || undefined });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? "カードを編集" : "カードを追加"}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.18)] border border-slate-200/80 overflow-hidden">
        {/* ヘッダー */}
        <div className="flex items-start justify-between px-5 pt-5 pb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">
              {isEdit ? "カードを編集" : "新しいカードを追加"}
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" />
              </svg>
              {columnTitle}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="閉じる"
            className="text-slate-300 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 -mt-0.5"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* フォーム */}
        <div className="px-5 pb-4 space-y-4">
          {/* タイトル */}
          <div>
            <label htmlFor="card-title" className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              タイトル <span className="text-red-400 normal-case tracking-normal font-medium">*</span>
            </label>
            <input
              id="card-title"
              ref={titleRef}
              type="text"
              value={title}
              onChange={(e) => { setTitle(e.target.value); if (titleError) setTitleError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              placeholder="タスクのタイトルを入力"
              aria-invalid={!!titleError}
              className={`w-full px-3 py-2.5 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                titleError ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:ring-indigo-200 focus:border-indigo-400"
              }`}
            />
            {titleError && <p role="alert" className="mt-1 text-xs text-red-500 flex items-center gap-1"><span>⚠</span>{titleError}</p>}
          </div>

          {/* 説明文 */}
          <div>
            <label htmlFor="card-desc" className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">説明文</label>
            <textarea
              id="card-desc"
              value={description}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="詳細・メモ（任意）"
              rows={3}
              className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 focus:bg-white transition-all resize-none"
            />
          </div>

          {/* 優先度 */}
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">優先度</p>
            <div className="flex gap-2">
              {PRIORITY_OPTIONS.map(({ value, label, dot, active }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setPriority(priority === value ? undefined : value)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold border rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    priority === value
                      ? `${active} ring-1`
                      : "bg-white text-slate-400 border-slate-200 hover:bg-slate-50 hover:text-slate-600"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${priority === value ? dot : "bg-slate-300"}`} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* 期限日 */}
          <div>
            <label htmlFor="card-due" className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">期限日</label>
            <input
              id="card-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* フッター */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100 bg-slate-50/70">
          {isEdit && onDelete ? (
            <button
              onClick={() => { onDelete(); onClose(); }}
              className="text-xs text-slate-400 hover:text-red-500 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 flex items-center gap-1.5"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
              </svg>
              削除
            </button>
          ) : <div />}
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-700 border border-slate-200 rounded-xl hover:bg-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              キャンセル
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
            >
              {isEdit ? "更新" : "追加"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
