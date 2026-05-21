"use client";

import { useState } from "react";
import {
  DndContext, PointerSensor, KeyboardSensor, closestCenter,
  useSensor, useSensors, type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useTodos } from "@/hooks/useTodos";
import { TodoInput } from "./TodoInput";
import { TodoItem } from "./TodoItem";
import { SortableTodoItem } from "./SortableTodoItem";
import { TodoFilter, type FilterType } from "./TodoFilter";

export function TodoPage() {
  const { todos, isLoaded, add, toggle, remove, reorder } = useTodos();
  const [filter, setFilter] = useState<FilterType>("all");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const total = todos.length;
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = total - activeCount;
  const progressPct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  const filteredTodos = todos.filter((t) => {
    if (filter === "active")    return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const emptyMessage: Record<FilterType, string> = {
    all:       "タスクがありません。上から追加してください。",
    active:    "未完了のタスクはありません。",
    completed: "完了済みのタスクはありません。",
  };

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) reorder(String(active.id), String(over.id));
  }

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* 装飾ブロブ */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-cyan-200/40 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* ヘッダー */}
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
            TODO リスト
          </h1>
          {isLoaded && total > 0 && (
            <div className="mt-3 space-y-2" aria-live="polite">
              <p className="text-sm text-slate-500">
                {activeCount === 0
                  ? "🎉 すべて完了しました！"
                  : `${activeCount} 件残り（${completedCount} / ${total} 件完了）`}
              </p>
              <div
                className="h-1.5 bg-slate-200 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="完了進捗"
              >
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </header>

        {/* カード */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-200/80 p-5 sm:p-6">
          <TodoInput onAdd={add} />

          {isLoaded && total > 0 && (
            <TodoFilter
              current={filter}
              counts={{ all: total, active: activeCount, completed: completedCount }}
              onChange={setFilter}
            />
          )}

          <section aria-label="タスク一覧">
            {!isLoaded ? (
              <div className="flex justify-center py-12" role="status" aria-label="読み込み中">
                <div className="w-6 h-6 border-2 border-violet-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredTodos.length === 0 ? (
              <p className="text-center text-sm text-slate-400 py-12">
                {emptyMessage[filter]}
              </p>
            ) : filter === "all" ? (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={filteredTodos.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                  <ul aria-label={`タスク ${filteredTodos.length} 件、ドラッグで並び替え可能`}>
                    {filteredTodos.map((todo) => (
                      <SortableTodoItem key={todo.id} todo={todo} onToggle={toggle} onDelete={remove} />
                    ))}
                  </ul>
                </SortableContext>
              </DndContext>
            ) : (
              <ul aria-label={`タスク ${filteredTodos.length} 件`}>
                {filteredTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} onToggle={toggle} onDelete={remove} />
                ))}
              </ul>
            )}
          </section>
        </div>

        {isLoaded && total > 0 && (
          <p className="mt-4 text-center text-xs text-slate-400">
            データはこのブラウザに保存されます
          </p>
        )}
      </div>
    </main>
  );
}
