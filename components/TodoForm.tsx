"use client";

import { useId, useState } from "react";

type Props = {
  onAdd: (title: string, dueDate: string | null) => void;
};

export default function TodoForm({ onAdd }: Props) {
  const titleId = useId();
  const dueId = useId();
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // 빈 문자열은 무시한다.
    if (!title.trim()) return;

    onAdd(title, dueDate || null);
    setTitle("");
    setDueDate("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      aria-label="할 일 추가"
    >
      <label htmlFor={titleId} className="sr-only">
        할 일 내용
      </label>
      <div className="flex gap-2">
        <input
          id={titleId}
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="무엇을 해야 하나요?"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-300 dark:border-zinc-700 dark:focus:border-zinc-500 dark:focus:ring-zinc-600"
        />
        <button
          type="submit"
          aria-label="할 일 추가"
          disabled={!title.trim()}
          className="shrink-0 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          추가
        </button>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <label
          htmlFor={dueId}
          className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
        >
          마감일 (선택)
        </label>
        <input
          id={dueId}
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          className="rounded-lg border border-zinc-200 bg-transparent px-2 py-1 text-xs outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-300 dark:border-zinc-700 dark:focus:border-zinc-500 dark:focus:ring-zinc-600"
        />
        {dueDate ? (
          <button
            type="button"
            onClick={() => setDueDate("")}
            aria-label="마감일 지우기"
            className="rounded-lg px-2 py-1 text-xs text-zinc-500 underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:text-zinc-400"
          >
            지우기
          </button>
        ) : null}
      </div>
    </form>
  );
}
