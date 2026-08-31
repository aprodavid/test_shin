import { STORAGE_VERSION, type Todo, type TodoStore } from "./types";

export const STORAGE_KEY = "todo-app.v1";

function isTodo(value: unknown): value is Todo {
  if (typeof value !== "object" || value === null) return false;
  const todo = value as Record<string, unknown>;
  return (
    typeof todo.id === "string" &&
    typeof todo.title === "string" &&
    typeof todo.done === "boolean" &&
    (typeof todo.dueDate === "string" || todo.dueDate === null) &&
    typeof todo.createdAt === "string"
  );
}

/**
 * localStorage에서 할 일 목록을 읽는다.
 * 값이 없거나 형식이 깨졌으면 빈 목록을 반환한다(앱이 죽지 않도록).
 */
export function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return [];

    const items = (parsed as Partial<TodoStore>).items;
    if (!Array.isArray(items)) return [];

    return items.filter(isTodo);
  } catch {
    return [];
  }
}

/** 할 일 목록을 localStorage에 저장한다. 실패해도 앱을 멈추지 않는다. */
export function saveTodos(items: Todo[]): void {
  if (typeof window === "undefined") return;

  try {
    const store: TodoStore = { version: STORAGE_VERSION, items };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // 사파리 프라이빗 모드 등 저장이 불가능한 환경은 조용히 무시한다.
  }
}
