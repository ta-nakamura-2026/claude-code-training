"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Todo } from "@/lib/types";
import { TodoItem } from "./TodoItem";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function DragHandle(props: React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      aria-label="ドラッグして並び替え"
      className="touch-none shrink-0 text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg p-1 transition-colors duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="9"  cy="5"  r="1.8" />
        <circle cx="15" cy="5"  r="1.8" />
        <circle cx="9"  cy="12" r="1.8" />
        <circle cx="15" cy="12" r="1.8" />
        <circle cx="9"  cy="19" r="1.8" />
        <circle cx="15" cy="19" r="1.8" />
      </svg>
    </button>
  );
}

export function SortableTodoItem({ todo, onToggle, onDelete }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: todo.id });

  return (
    <TodoItem
      todo={todo}
      onToggle={onToggle}
      onDelete={onDelete}
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      isDragging={isDragging}
      dragHandle={<DragHandle {...attributes} {...listeners} />}
    />
  );
}
