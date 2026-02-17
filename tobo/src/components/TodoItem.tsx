import { useState } from "react";
import { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, title: string, description: string) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, editTitle, editDesc);
      setIsEditing(false);
    }
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-3 ${todo.completed ? "opacity-60" : ""}`}>
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
          className="mt-1 w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
        />
        
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                rows={2}
              />
              <div className="flex gap-2">
                <button onClick={handleSave} className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Save</button>
                <button onClick={() => setIsEditing(false)} className="text-sm bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500">Cancel</button>
              </div>
            </div>
          ) : (
            <div className="group">
              <h3 className={`text-lg font-medium ${todo.completed ? "line-through text-gray-500" : "text-slate-800"}`}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className={`text-sm mt-1 ${todo.completed ? "line-through text-gray-400" : "text-slate-600"}`}>
                  {todo.description}
                </p>
              )}
              <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setIsEditing(true)} className="text-xs text-blue-600 hover:underline">Edit</button>
                <button onClick={() => onDelete(todo.id)} className="text-xs text-red-600 hover:underline">Delete</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};