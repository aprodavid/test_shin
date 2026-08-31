"use client";

import { useEffect, useRef, useState } from "react";
import DueBadge from "@/components/DueBadge";
import type { Todo } from "@/lib/todo";

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string, dueDate: string | null) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);
  const [draftDueDate, setDraftDueDate] = useState(todo.dueDate ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  function startEditing() {
    setDraftTitle(todo.title);
    setDraftDueDate(todo.dueDate ?? "");
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
    setDraftTitle(todo.title);
    setDraftDueDate(todo.dueDate ?? "");
  }

  function commitEditing() {
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      // 빈 제목으로는 저장하지 않고 원래 값으로 되돌린다.
      cancelEditing();
      return;
    }
    onUpdate(todo.id, trimmed, draftDueDate === "" ? null : draftDueDate);
    setIsEditing(false);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      commitEditing();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelEditing();
    }
  }

  return (
    <li className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        aria-label={`${todo.title} 완료 여부`}
        className="size-4 shrink-0 cursor-pointer accent-slate-900 dark:accent-slate-100"
      />

      {isEditing ? (
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <input
            ref={inputRef}
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="할 일 수정"
            className="min-w-0 flex-1 rounded-md border border-slate-900 bg-white px-2 py-1 text-sm text-slate-900 outline-none dark:border-slate-400 dark:bg-slate-950 dark:text-slate-100"
          />
          <input
            type="date"
            value={draftDueDate}
            onChange={(e) => setDraftDueDate(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="마감일 수정 (선택)"
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:[color-scheme:dark]"
          />
          <span className="hidden text-xs text-slate-400 sm:inline">
            Enter 저장 · Esc 취소
          </span>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={startEditing}
            title="클릭해서 수정"
            className={`min-w-0 flex-1 truncate text-left text-sm transition ${
              todo.done
                ? "text-slate-400 line-through dark:text-slate-600"
                : "text-slate-900 dark:text-slate-100"
            }`}
          >
            {todo.title}
          </button>

          {todo.dueDate && <DueBadge dueDate={todo.dueDate} muted={todo.done} />}

          <button
            type="button"
            onClick={() => onDelete(todo.id)}
            aria-label={`${todo.title} 삭제`}
            className="shrink-0 rounded-md px-2 py-1 text-xs text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400"
          >
            삭제
          </button>
        </>
      )}
    </li>
  );
}
