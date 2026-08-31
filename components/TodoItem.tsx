"use client";

import { useEffect, useId, useRef, useState } from "react";
import DueBadge from "./DueBadge";
import { getDueBadge } from "@/lib/date";
import type { Todo } from "@/lib/types";

type Props = {
  todo: Todo;
  today: string | null;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string, dueDate: string | null) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({
  todo,
  today,
  onToggle,
  onUpdate,
  onDelete,
}: Props) {
  const checkboxId = useId();
  const editTitleId = useId();
  const editDueId = useId();

  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);
  const [draftDue, setDraftDue] = useState(todo.dueDate ?? "");
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) titleInputRef.current?.select();
  }, [editing]);

  function startEditing() {
    setDraftTitle(todo.title);
    setDraftDue(todo.dueDate ?? "");
    setEditing(true);
  }

  function commit() {
    // 빈 제목으로는 저장하지 않는다.
    if (!draftTitle.trim()) {
      cancel();
      return;
    }
    onUpdate(todo.id, draftTitle.trim(), draftDue || null);
    setEditing(false);
  }

  function cancel() {
    setDraftTitle(todo.title);
    setDraftDue(todo.dueDate ?? "");
    setEditing(false);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      commit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancel();
    }
  }

  const badge =
    todo.dueDate && today
      ? getDueBadge(todo.dueDate, today, todo.done)
      : null;

  return (
    <li className="flex items-start gap-3 border-b border-zinc-100 px-3 py-3 last:border-b-0 dark:border-zinc-800">
      <input
        id={checkboxId}
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="mt-0.5 size-4 shrink-0 accent-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:accent-zinc-200"
      />
      <label htmlFor={checkboxId} className="sr-only">
        {todo.done ? `'${todo.title}' 완료 취소` : `'${todo.title}' 완료 표시`}
      </label>

      {editing ? (
        <div className="flex min-w-0 flex-1 flex-col gap-2" onKeyDown={handleKeyDown}>
          <label htmlFor={editTitleId} className="sr-only">
            할 일 내용 수정
          </label>
          <input
            id={editTitleId}
            ref={titleInputRef}
            type="text"
            value={draftTitle}
            autoFocus
            onChange={(event) => setDraftTitle(event.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-2 py-1 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-300 dark:border-zinc-600 dark:focus:ring-zinc-600"
          />
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={editDueId}
              className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
            >
              마감일
            </label>
            <input
              id={editDueId}
              type="date"
              value={draftDue}
              onChange={(event) => setDraftDue(event.target.value)}
              className="rounded-lg border border-zinc-300 bg-transparent px-2 py-1 text-xs outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-300 dark:border-zinc-600 dark:focus:ring-zinc-600"
            />
            <button
              type="button"
              onClick={commit}
              aria-label="수정 내용 저장"
              className="rounded-lg bg-zinc-900 px-3 py-1 text-xs font-medium text-white hover:bg-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:bg-zinc-100 dark:text-zinc-900"
            >
              저장
            </button>
            <button
              type="button"
              onClick={cancel}
              aria-label="수정 취소"
              className="rounded-lg px-3 py-1 text-xs text-zinc-500 hover:text-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              취소
            </button>
          </div>
          <p className="text-xs text-zinc-400">Enter로 저장, Esc로 취소</p>
        </div>
      ) : (
        <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
          <button
            type="button"
            onClick={startEditing}
            aria-label={`'${todo.title}' 수정`}
            className={`min-w-0 flex-1 break-words text-left text-sm leading-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${
              todo.done
                ? "text-zinc-400 line-through dark:text-zinc-500"
                : "text-zinc-900 dark:text-zinc-100"
            }`}
          >
            {todo.title}
          </button>
          {badge ? <DueBadge badge={badge} /> : null}
        </div>
      )}

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`'${todo.title}' 삭제`}
        className="shrink-0 rounded-lg px-2 py-1 text-xs text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:hover:bg-red-950 dark:hover:text-red-400"
      >
        삭제
      </button>
    </li>
  );
}
