import { useTodos } from "./hooks/useTodos";
import { TodoForm } from "./components/TodoForm";
import { TodoItem } from "./components/TodoItem";

function App() {
  const { todos, loading, addTodo, toggleTodo, deleteTodo, updateTodo } = useTodos();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading todos...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">TodoMinder</h1>
          <p className="text-slate-600">Simple task management</p>
        </header>

        <TodoForm onAdd={addTodo} />

        <div className="space-y-2">
          {todos.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-white rounded-lg border border-dashed border-gray-300">
              No todos yet. Add one above!
            </div>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))
          )}
        </div>
        
        {todos.length > 0 && (
          <div className="mt-6 text-center text-sm text-slate-500">
            {todos.filter(t => t.completed).length} of {todos.length} tasks completed
          </div>
        )}
      </div>
    </div>
  );
}

export default App;