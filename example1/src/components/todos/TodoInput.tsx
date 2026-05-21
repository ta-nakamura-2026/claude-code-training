"use client";

import { useState } from "react";

interface Props {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("タスクを入力してください");
      return;
    }
    if (trimmed.length > 100) {
      setError("100文字以内で入力してください");
      return;
    }
    setError("");
    onAdd(trimmed);
    setText("");
  }

  return (
    <div className="mb-5">
      <div className="flex gap-2">
        <label htmlFor="todo-input" className="sr-only">新しいタスク</label>
        <input
          id="todo-input"
          type="text"
          value={text}
          onChange={(e) => { setText(e.target.value); if (error) setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="新しいタスクを入力..."
          aria-invalid={!!error}
          aria-describedby={error ? "todo-input-error" : undefined}
          className={`flex-1 px-4 py-2.5 text-sm bg-slate-50 text-slate-800 placeholder:text-slate-400 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${
            error
              ? "border-red-300 focus:ring-red-200 focus:border-red-400"
              : "border-slate-200 focus:ring-violet-200 focus:border-violet-400"
          }`}
        />
        <button
          onClick={handleSubmit}
          aria-label="タスクを追加"
          className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-violet-500 to-cyan-500 rounded-xl hover:from-violet-400 hover:to-cyan-400 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 transition-all duration-200 shadow-md shadow-violet-200"
        >
          追加
        </button>
      </div>
      {error && (
        <div id="todo-input-error" role="alert" className="flex items-center gap-1.5 mt-2 text-xs text-red-500">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
}
