import { useState } from "react";

// Todo Interface
interface Todo {
  id: number;
  task: string;
  done: boolean;
}

// User Type
type User = {
  username: string;
  email: string;
};

function App() {
  // 1. Counter State
  const [count, setCount] = useState<number>(0);

  // 2. User State
  const [user, setUser] = useState<User | null>(null);

  // 3. Todo State
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      task: "Learn TypeScript",
      done: false,
    },
    {
      id: 2,
      task: "Practice React",
      done: true,
    },
  ]);

  // Input State
  const [task, setTask] = useState<string>("");

  // Add Todo Function
  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      task: task,
      done: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setTask("");
  };

  // Toggle Todo Function
  const toggleTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  };

  // Delete Todo Function
  const deleteTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  // Completed Tasks
  const completedTodos = todos.filter((todo) => todo.done).length;

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-5xl space-y-8">

        {/* Header */}
        <header className="text-center">
          <div className="mb-3 inline-flex items-center rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
            React + TypeScript
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
            Student Exercises
          </h1>

          <p className="mt-3 text-slate-500">
            Practice useState, Types, Interfaces and React
          </p>
        </header>

        {/* Exercise 1: Counter */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <span className="text-sm font-semibold text-blue-600">
              EXERCISE 01
            </span>

            <h2 className="mt-1 text-2xl font-bold text-slate-800">
              Counter
            </h2>

            <p className="mt-1 text-slate-500">
              Increase or decrease the number using buttons.
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 rounded-xl bg-slate-50 py-8">
            {/* Decrement Button */}
            <button
              onClick={() => setCount((prev) => prev - 1)}
              className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl bg-rose-500 text-3xl font-bold text-white shadow-lg shadow-rose-500/20 transition-all duration-200 hover:scale-105 hover:bg-rose-600 active:scale-95"
            >
              −
            </button>

            {/* Count */}
            <span className="min-w-20 text-center text-5xl font-extrabold text-slate-800">
              {count}
            </span>

            {/* Increment Button */}
            <button
              onClick={() => setCount((prev) => prev + 1)}
              className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl bg-emerald-500 text-3xl font-bold text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:scale-105 hover:bg-emerald-600 active:scale-95"
            >
              +
            </button>
          </div>

          {/* Reset Button */}
          <div className="mt-5 flex justify-center">
            <button
              onClick={() => setCount(0)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-2.5 font-semibold text-slate-600 transition-all hover:bg-slate-100 active:scale-95"
            >
              Reset Counter
            </button>
          </div>
        </section>

        {/* Exercise 2: User State */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <span className="text-sm font-semibold text-purple-600">
              EXERCISE 02
            </span>

            <h2 className="mt-1 text-2xl font-bold text-slate-800">
              User State
            </h2>

            <p className="mt-1 text-slate-500">
              Render user information only when user is not null.
            </p>
          </div>

          {user !== null ? (
            /* Logged In */
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-2xl font-bold text-white shadow-md">
                  {user.username.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {user.username}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {user.email}
                  </p>

                  <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Logged In
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={() => setUser(null)}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-2.5 font-semibold text-rose-600 transition-all duration-200 hover:border-rose-500 hover:bg-rose-500 hover:text-white active:scale-95"
              >
                <span>↪</span>
                Logout
              </button>
            </div>
          ) : (
            /* Logged Out */
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-slate-200 text-2xl">
                👤
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                No User Logged In
              </h3>

              <p className="mt-2 text-slate-500">
                Click the button below to login.
              </p>

              {/* Login Button */}
              <button
                onClick={() =>
                  setUser({
                    username: "Osman",
                    email: "osman@example.com",
                  })
                }
                className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl active:scale-95"
              >
                <span>↪</span>
                Login
              </button>
            </div>
          )}
        </section>

        {/* Exercise 3: Todo List */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <span className="text-sm font-semibold text-indigo-600">
              EXERCISE 03
            </span>

            <h2 className="mt-1 text-2xl font-bold text-slate-800">
              Todo List
            </h2>

            <p className="mt-1 text-slate-500">
              Add tasks, mark them completed, or delete them.
            </p>
          </div>

          {/* Todo Statistics */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-indigo-50 p-4">
              <p className="text-sm font-medium text-indigo-600">
                Total Tasks
              </p>

              <p className="mt-1 text-3xl font-bold text-indigo-700">
                {todos.length}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-sm font-medium text-emerald-600">
                Completed
              </p>

              <p className="mt-1 text-3xl font-bold text-emerald-700">
                {completedTodos}
              </p>
            </div>
          </div>

          {/* Input and Add Button */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTodo();
                }
              }}
              placeholder="Enter your new task..."
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />

            {/* Add Button */}
            <button
              onClick={addTodo}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg active:scale-95"
            >
              <span className="text-xl">+</span>
              Add Task
            </button>
          </div>

          {/* Todo List */}
          <div className="space-y-3">
            {todos.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-slate-200 py-10 text-center">
                <p className="text-lg font-semibold text-slate-500">
                  No tasks yet
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Add your first task above.
                </p>
              </div>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-indigo-200 hover:bg-white hover:shadow-sm"
                >
                  {/* Checkbox and Task */}
                  <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => toggleTodo(todo.id)}
                      className="h-5 w-5 cursor-pointer accent-indigo-600"
                    />

                    <span
                      className={`break-words font-medium ${
                        todo.done
                          ? "text-slate-400 line-through"
                          : "text-slate-700"
                      }`}
                    >
                      {todo.task}
                    </span>
                  </label>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-rose-500 transition-all duration-200 hover:bg-rose-100 hover:text-rose-700 active:scale-95"
                  >
                    <span>✕</span>
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {todos.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-500">
                {completedTodos} of {todos.length} tasks completed
              </p>

              <button
                onClick={() => setTodos([])}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-800 active:scale-95"
              >
                Clear All Tasks
              </button>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="pb-4 text-center text-sm text-slate-400">
          Built with React, TypeScript & Tailwind CSS
        </footer>
      </div>
    </div>
  );
}

export default App;