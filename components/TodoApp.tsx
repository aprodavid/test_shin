"use client";

import { useEffect, useMemo, useState } from "react";
import FilterTabs from "./FilterTabs";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import { todayKey } from "@/lib/date";
import { loadTodos, saveTodos } from "@/lib/storage";
import { createTodo, filterTodos, sortTodos } from "@/lib/todos";
import type { Filter, Todo } from "@/lib/types";

const EMPTY_MESSAGE: Record<Filter, { title: string; hint: string }> = {
  all: {
    title: "할 일이 없습니다",
    hint: "위 입력창에 첫 번째 할 일을 적어보세요.",
  },
  active: {
    title: "진행 중인 할 일이 없습니다",
    hint: "모두 끝냈네요. 잠시 쉬어가도 좋겠어요.",
  },
  done: {
    title: "완료한 할 일이 없습니다",
    hint: "항목을 체크하면 여기에 모입니다.",
  },
};

export default function TodoApp() {
  // 첫 렌더는 항상 빈 목록으로 그린다(SSR hydration mismatch 방지).
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  // 오늘 날짜도 마운트 후에 계산해야 서버/클라이언트 시간대 차이가 생기지 않는다.
  const [today, setToday] = useState<string | null>(null);

  // 마운트 후에 localStorage에서 값을 불러와 교체한다.
  useEffect(() => {
    setTodos(loadTodos());
    setToday(todayKey());
    setLoaded(true);
  }, []);

  // 목록이 바뀔 때마다 저장한다(불러오기 전에는 덮어쓰지 않는다).
  useEffect(() => {
    if (!loaded) return;
    saveTodos(todos);
  }, [todos, loaded]);

  const visibleTodos = useMemo(
    () => sortTodos(filterTodos(todos, filter)),
    [todos, filter],
  );

  const total = todos.length;
  const activeCount = todos.filter((todo) => !todo.done).length;
  const doneCount = total - activeCount;

  function handleAdd(title: string, dueDate: string | null) {
    if (!title.trim()) return;
    setTodos((prev) => [...prev, createTodo(title, dueDate)]);
  }

  function handleToggle(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function handleUpdate(id: string, title: string, dueDate: string | null) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, title: title.trim(), dueDate } : todo,
      ),
    );
  }

  function handleDelete(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function handleClearDone() {
    if (doneCount === 0) return;
    if (!window.confirm(`완료한 ${doneCount}개 항목을 지울까요?`)) return;
    setTodos((prev) => prev.filter((todo) => !todo.done));
  }

  const empty = EMPTY_MESSAGE[filter];

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">할 일</h1>
        <p
          className="mt-1 text-sm text-zinc-500 dark:text-zinc-400"
          aria-live="polite"
        >
          진행 중 {activeCount}개 / 전체 {total}개
        </p>
      </header>

      <TodoForm onAdd={handleAdd} />

      <FilterTabs value={filter} onChange={setFilter} />

      <section
        aria-label="할 일 목록"
        className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      >
        {visibleTodos.length > 0 ? (
          <ul>
            {visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                today={today}
                onToggle={handleToggle}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        ) : (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {empty.title}
            </p>
            <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
              {empty.hint}
            </p>
          </div>
        )}
      </section>

      {doneCount > 0 ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleClearDone}
            aria-label={`완료한 ${doneCount}개 항목 모두 지우기`}
            className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:border-red-300 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-red-900 dark:hover:text-red-400"
          >
            완료 항목 모두 지우기 ({doneCount})
          </button>
        </div>
      ) : null}

      <p className="text-center text-xs text-zinc-400 dark:text-zinc-600">
        모든 데이터는 이 브라우저에만 저장됩니다.
      </p>
    </div>
  );
}
