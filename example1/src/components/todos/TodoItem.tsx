"use client";

import type { Todo } from "@/lib/types";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  ref?: (node: HTMLLIElement | null) => void;
  style?: React.CSSProperties;
  isDragging?: boolean;
  dragHandle?: React.ReactNode;
}

export function TodoItem({ todo, onToggle, onDelete, ref, style, isDragging, dragHandle }: Props) {
  return (
    <li
      ref={ref}
      style={style}
      className={`flex items-center gap-3 py-3 border-b border-slate-100 last:border-0 group transition-all duration-200 ${
        isDragging ? "opacity-40 scale-[0.98]" : ""
      }`}
    >
      {dragHandle}

      <button
        role="checkbox"
        aria-checked={todo.completed}
        aria-label={`「${todo.text}」を${todo.completed ? "未完了" : "完了"}にする`}
        onClick={() => onToggle(todo.id)}
        className={`w-5 h-5 shrink-0 rounded-md border-2 flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 ${
          todo.completed
            ? "bg-gradient-to-br from-violet-500 to-cyan-500 border-transparent shadow-sm shadow-violet-200"
            : "border-slate-300 hover:border-violet-400 bg-white"
        }`}
      >
        {todo.completed && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <span
        onClick={() => onToggle(todo.id)}
        className={`flex-1 text-sm cursor-pointer select-none transition-colors duration-200 ${
          todo.completed ? "line-through text-slate-400" : "text-slate-700 hover:text-slate-900"
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        aria-label={`「${todo.text}」を削除`}
        className="shrink-0 text-slate-300 hover:text-red-400 p-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 transition-all duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-red-50"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14H6L5 6" />
          <path d="M10 11v6M14 11v6" />
          <path d="M9 6V4h6v2" />
        </svg>
      </button>
    </li>
  );
}
