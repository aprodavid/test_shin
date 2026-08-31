import type { Filter, Todo } from "./types";

/** 새 할 일을 만든다. */
export function createTodo(title: string, dueDate: string | null): Todo {
  return {
    id: createId(),
    title: title.trim(),
    done: false,
    dueDate: dueDate || null,
    createdAt: new Date().toISOString(),
  };
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // randomUUID를 쓸 수 없는 환경(비보안 컨텍스트 등)을 위한 대비책
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * 미완료 항목이 위, 완료 항목이 아래.
 * 각 그룹 안에서는 마감일이 빠른 순, 마감일이 없는 항목은 맨 뒤.
 */
export function sortTodos(items: Todo[]): Todo[] {
  return [...items].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;

    if (a.dueDate !== b.dueDate) {
      if (a.dueDate === null) return 1;
      if (b.dueDate === null) return -1;
      return a.dueDate < b.dueDate ? -1 : 1;
    }

    return a.createdAt.localeCompare(b.createdAt);
  });
}

export function filterTodos(items: Todo[], filter: Filter): Todo[] {
  if (filter === "active") return items.filter((item) => !item.done);
  if (filter === "done") return items.filter((item) => item.done);
  return items;
}
