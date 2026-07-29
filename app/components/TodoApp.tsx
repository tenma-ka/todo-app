"use client";

import { useEffect, useState } from "react";
import type { Todo } from "@/app/types/todo";

const STORAGE_KEY = "simple-todo-app:todos";

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Todo[]) : [];
  } catch {
    return [];
  }
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [text, setText] = useState("");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setTodos((prev) => [
      {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random()}`,
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
    setText("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="w-full max-w-md" suppressHydrationWarning>
      <div className="rounded-3xl border border-black/5 bg-white/80 p-6 shadow-xl shadow-black/5 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">ToDo</h1>
          <p className="mt-1 text-sm text-black/50 dark:text-white/50">
            {todos.length === 0
              ? "タスクを追加して始めましょう"
              : `残り ${remainingCount} 件 / 全 ${todos.length} 件`}
          </p>
        </header>

        <form onSubmit={addTodo} className="mb-6 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="新しいタスクを入力"
            aria-label="新しいタスク"
            className="flex-1 rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-black/30 dark:border-white/15 dark:bg-white/10 dark:focus:border-white/40"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="rounded-xl bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-30 dark:bg-white dark:text-black dark:hover:bg-white/80"
          >
            追加
          </button>
        </form>

        {todos.length === 0 ? (
          <p className="rounded-xl border border-dashed border-black/10 py-10 text-center text-sm text-black/40 dark:border-white/15 dark:text-white/40">
            タスクはありません
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="group flex items-center gap-3 rounded-xl border border-black/5 bg-white px-4 py-3 transition hover:border-black/10 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => toggleTodo(todo.id)}
                  aria-pressed={todo.completed}
                  aria-label={
                    todo.completed ? "未完了に戻す" : "完了にする"
                  }
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                    todo.completed
                      ? "border-black bg-black dark:border-white dark:bg-white"
                      : "border-black/25 dark:border-white/30"
                  }`}
                >
                  {todo.completed && (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3 w-3 text-white dark:text-black"
                    >
                      <path
                        d="M3 8.5L6.5 12L13 4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>

                <span
                  className={`flex-1 break-words text-sm ${
                    todo.completed
                      ? "text-black/35 line-through dark:text-white/30"
                      : "text-black/85 dark:text-white/90"
                  }`}
                >
                  {todo.text}
                </span>

                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="削除"
                  className="shrink-0 rounded-lg p-1.5 text-black/30 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:text-white/30 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M5 5L15 15M15 5L5 15"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
