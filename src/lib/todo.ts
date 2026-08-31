export type Todo = {
  id: string;
  title: string;
  done: boolean;
  dueDate: string | null; // 'YYYY-MM-DD' 또는 null
  createdAt: string; // ISO 문자열
};

export const STORAGE_KEY = "todo-app.v1";
export const STORAGE_VERSION = 1;

export type TodoStore = {
  version: typeof STORAGE_VERSION;
  items: Todo[];
};

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isTodo(value: unknown): value is Todo {
  if (typeof value !== "object" || value === null) return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    typeof t.title === "string" &&
    typeof t.done === "boolean" &&
    (t.dueDate === null ||
      (typeof t.dueDate === "string" && DATE_PATTERN.test(t.dueDate))) &&
    typeof t.createdAt === "string"
  );
}

/**
 * localStorage에서 할 일 목록을 읽는다.
 * 값이 없거나 JSON 파싱/형식 검증에 실패하면 빈 목록을 돌려준다.
 */
export function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return [];
  }
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return [];
    const items = (parsed as Partial<TodoStore>).items;
    if (!Array.isArray(items)) return [];
    return items.filter(isTodo);
  } catch {
    return [];
  }
}

export function saveTodos(items: Todo[]): void {
  if (typeof window === "undefined") return;
  const store: TodoStore = { version: STORAGE_VERSION, items };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // 저장 공간이 없거나 접근이 막혀도 앱이 죽지 않게 무시한다.
  }
}

export function createTodo(title: string, dueDate: string | null): Todo {
  return {
    id: crypto.randomUUID(),
    title,
    done: false,
    dueDate,
    createdAt: new Date().toISOString(),
  };
}
