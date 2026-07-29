import TodoApp from "@/app/components/TodoApp";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.04),_transparent_60%)] px-4 py-16 dark:bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_60%)]">
      <TodoApp />
    </div>
  );
}
