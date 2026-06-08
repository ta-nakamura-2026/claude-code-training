"use client";

import { useEffect, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import type { KanbanCard, KanbanColumn, Priority } from "@/lib/types";

const STORAGE_KEY = "kanban-v1";

const DEFAULT_COLUMNS: KanbanColumn[] = [
  { id: "col-todo",        title: "未着手",  isDefault: true, createdAt: new Date().toISOString() },
  { id: "col-in-progress", title: "進行中",  isDefault: true, createdAt: new Date().toISOString() },
  { id: "col-done",        title: "完了",    isDefault: true, createdAt: new Date().toISOString() },
];

interface KanbanState {
  columns: KanbanColumn[];
  cards: KanbanCard[];
}

const DEFAULT_STATE: KanbanState = { columns: DEFAULT_COLUMNS, cards: [] };

function load(): KanbanState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as KanbanState) : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

function save(state: KanbanState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export interface CardFormData {
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string;
}

export function useKanban() {
  const [state, setState] = useState<KanbanState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(load());
    setIsLoaded(true);
  }, []);

  function update(next: KanbanState) {
    setState(next);
    save(next);
  }

  function addCard(columnId: string, data: CardFormData) {
    const card: KanbanCard = {
      id: crypto.randomUUID(),
      columnId,
      title: data.title,
      description: data.description,
      priority: data.priority,
      dueDate: data.dueDate,
      createdAt: new Date().toISOString(),
    };
    update({ ...state, cards: [...state.cards, card] });
  }

  function updateCard(id: string, data: CardFormData) {
    update({
      ...state,
      cards: state.cards.map((c) =>
        c.id === id ? { ...c, ...data } : c
      ),
    });
  }

  function deleteCard(id: string) {
    update({ ...state, cards: state.cards.filter((c) => c.id !== id) });
  }

  function moveCard(activeId: string, toColumnId: string, overId: string | null) {
    const cards = [...state.cards];
    const activeIdx = cards.findIndex((c) => c.id === activeId);
    if (activeIdx === -1) return;

    const moved = { ...cards[activeIdx], columnId: toColumnId };
    cards.splice(activeIdx, 1);

    if (overId) {
      const overIdx = cards.findIndex((c) => c.id === overId);
      cards.splice(overIdx >= 0 ? overIdx : cards.length, 0, moved);
    } else {
      cards.push(moved);
    }

    update({ ...state, cards });
  }

  function reorderCards(activeId: string, overId: string) {
    const cards = state.cards;
    const from = cards.findIndex((c) => c.id === activeId);
    const to   = cards.findIndex((c) => c.id === overId);
    if (from === -1 || to === -1 || from === to) return;
    update({ ...state, cards: arrayMove(cards, from, to) });
  }

  function addColumn(title: string) {
    const col: KanbanColumn = {
      id: crypto.randomUUID(),
      title,
      isDefault: false,
      createdAt: new Date().toISOString(),
    };
    update({ ...state, columns: [...state.columns, col] });
  }

  function renameColumn(id: string, title: string) {
    update({
      ...state,
      columns: state.columns.map((c) => (c.id === id ? { ...c, title } : c)),
    });
  }

  function deleteColumn(id: string) {
    update({
      columns: state.columns.filter((c) => c.id !== id),
      cards: state.cards.filter((c) => c.columnId !== id),
    });
  }

  return {
    columns: state.columns,
    cards: state.cards,
    isLoaded,
    addCard,
    updateCard,
    deleteCard,
    moveCard,
    reorderCards,
    addColumn,
    renameColumn,
    deleteColumn,
  };
}
