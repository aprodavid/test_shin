export type Todo = {
  id: string;
  title: string;
  done: boolean;
  /** 'YYYY-MM-DD' 형식, 마감일이 없으면 null */
  dueDate: string | null;
  /** ISO 문자열 */
  createdAt: string;
};

export const STORAGE_VERSION = 1 as const;

export type TodoStore = {
  version: typeof STORAGE_VERSION;
  items: Todo[];
};

export type Filter = "all" | "active" | "done";
