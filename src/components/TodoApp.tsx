"use client";

import TodoForm from "@/components/TodoForm";
import TodoItem from "@/components/TodoItem";
import {
  addTodo,
  deleteTodo,
  toggleTodo,
  updateTodo,
  useIsHydrated,
  useTodos,
} from "@/lib/todoStore";

export default function TodoApp() {
  const todos = useTodos();
  const isHydrated = useIsHydrated();

  const remaining = todos.filter((todo) => !todo.done).length;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-10 sm:py-16">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          To-Do
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          이 브라우저에만 저장됩니다. 서버도, 로그인도 없습니다.
        </p>
      </header>

      <TodoForm onAdd={addTodo} />

      {!isHydrated ? (
        <p className="py-10 text-center text-sm text-slate-400">불러오는 중…</p>
      ) : todos.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 py-10 text-center text-sm text-slate-400 dark:border-slate-700 dark:text-slate-500">
          아직 할 일이 없습니다. 위에서 하나 추가해 보세요.
        </p>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            전체 {todos.length}개 · 남은 일 {remaining}개
          </p>
        </>
      )}
    </div>
  );
}
