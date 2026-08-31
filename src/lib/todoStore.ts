"use client";

import { useSyncExternalStore } from "react";
import {
  STORAGE_KEY,
  createTodo,
  loadTodos,
  saveTodos,
  type Todo,
} from "@/lib/todo";

/**
 * localStorage를 감싼 아주 작은 외부 스토어.
 * useSyncExternalStore로 구독하므로 effect에서 상태를 다시 채울 필요가 없고,
 * 다른 탭에서 바뀐 내용도 storage 이벤트로 함께 반영된다.
 */

const EMPTY: Todo[] = [];

let cache: Todo[] | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function handleStorageEvent(event: StorageEvent) {
  // key가 null이면 localStorage.clear()
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  cache = null; // 다음 스냅샷에서 다시 읽는다
  emit();
}

export function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorageEvent);
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

export function getSnapshot(): Todo[] {
  cache ??= loadTodos();
  return cache;
}

/** 서버 렌더와 하이드레이션 시점에는 항상 빈 목록. */
export function getServerSnapshot(): Todo[] {
  return EMPTY;
}

function setTodos(updater: (prev: Todo[]) => Todo[]) {
  cache = updater(getSnapshot());
  saveTodos(cache);
  emit();
}

export function useTodos(): Todo[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** 하이드레이션이 끝났는지 여부. 저장된 목록을 읽기 전 빈 상태를 보여주지 않기 위해 쓴다. */
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function addTodo(title: string, dueDate: string | null) {
  setTodos((prev) => [...prev, createTodo(title, dueDate)]);
}

export function toggleTodo(id: string) {
  setTodos((prev) =>
    prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
  );
}

export function updateTodo(id: string, title: string, dueDate: string | null) {
  setTodos((prev) =>
    prev.map((todo) => (todo.id === id ? { ...todo, title, dueDate } : todo)),
  );
}

export function deleteTodo(id: string) {
  setTodos((prev) => prev.filter((todo) => todo.id !== id));
}
