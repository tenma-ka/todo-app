"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "todo-app:tasks";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        // 初回マウント時に localStorage（外部ストレージ）から一度だけ読み込む
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTodos(JSON.parse(stored));
      }
    } catch {
      // 破損データは無視して空の状態から始める
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, isLoaded]);

  function addTodo(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: crypto.randomUUID(), text: trimmed, completed: false },
      ...prev,
    ]);
    setText("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <main className="flex min-h-screen w-full items-start justify-center px-4 py-16 sm:items-center">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">ToDo</h1>
          <p className="mt-2 text-sm text-foreground/60">
            今日やることを、シンプルに管理しよう
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-xl shadow-black/5 sm:p-6">
          <form onSubmit={addTodo} className="flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="新しいタスクを入力…"
              aria-label="新しいタスク"
              className="flex-1 rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
            <button
              type="submit"
              disabled={!text.trim()}
              className="shrink-0 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-40"
            >
              追加
            </button>
          </form>

          <div className="mt-6">
            {todos.length === 0 ? (
              <p className="py-10 text-center text-sm text-foreground/40">
                タスクはまだありません。最初のタスクを追加しましょう。
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {todos.map((todo) => (
                  <li
                    key={todo.id}
                    className="group flex items-center gap-3 rounded-xl border border-transparent bg-surface-muted px-4 py-3 transition hover:border-border"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTodo(todo.id)}
                      aria-pressed={todo.completed}
                      aria-label={
                        todo.completed
                          ? `${todo.text} を未完了に戻す`
                          : `${todo.text} を完了にする`
                      }
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                        todo.completed
                          ? "border-accent bg-accent text-white"
                          : "border-border text-transparent hover:border-accent"
                      }`}
                    >
                      <svg
                        viewBox="0 0 12 10"
                        fill="none"
                        className="h-3 w-3"
                        aria-hidden="true"
                      >
                        <path
                          d="M1 5L4.5 8.5L11 1.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <span
                      className={`flex-1 break-all text-sm transition ${
                        todo.completed
                          ? "text-foreground/35 line-through"
                          : "text-foreground"
                      }`}
                    >
                      {todo.text}
                    </span>

                    <button
                      type="button"
                      onClick={() => deleteTodo(todo.id)}
                      aria-label={`${todo.text} を削除`}
                      className="shrink-0 rounded-lg p-1.5 text-foreground/30 opacity-0 transition hover:bg-danger/10 hover:text-danger group-hover:opacity-100 focus:opacity-100"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 5L15 15M15 5L5 15"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {todos.length > 0 && (
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-foreground/50">
              <span>
                残り {remaining} / {todos.length} 件
              </span>
              <span>すべてこの端末に保存されます</span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
