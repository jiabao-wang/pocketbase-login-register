
'use client';

import { useState, useEffect, useRef } from 'react';
import { pb } from '@/lib/pocketbase';
import { useAuth } from '@/lib/auth';

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  created: string;
  updated: string;
}

export function TodoList() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const isMountedRef = useRef(true);

  const loadTodos = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const resultList = await pb.collection('todos').getList(1, 50, {
        sort: '-created',
      });
      if (isMountedRef.current) {
        setTodos(resultList.items as unknown as Todo[]);
      }
    } catch (err: any) {
      // 忽略自动取消的错误
      if (err.isAbort) {
        console.log('Request was aborted (this is normal)');
        return;
      }
      console.error('Failed to load todos:', err);
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    if (user) {
      loadTodos();
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [user]);

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim() || !user) return;

    try {
      await pb.collection('todos').create({
        title: newTodo,
        completed: false,
      });
      setNewTodo('');
      loadTodos();
    } catch (err) {
      console.error('Failed to add todo:', err);
    }
  };

  const toggleTodo = async (todo: Todo) => {
    try {
      await pb.collection('todos').update(todo.id, {
        completed: !todo.completed,
      });
      loadTodos();
    } catch (err) {
      console.error('Failed to update todo:', err);
    }
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
  };

  const saveEdit = async () => {
    if (!editingId || !editingTitle.trim()) return;

    try {
      await pb.collection('todos').update(editingId, {
        title: editingTitle,
      });
      setEditingId(null);
      loadTodos();
    } catch (err) {
      console.error('Failed to update todo:', err);
    }
  };

  const deleteTodo = async (id: string) => {
    if (!confirm('Are you sure you want to delete this todo?')) return;

    try {
      await pb.collection('todos').delete(id);
      loadTodos();
    } catch (err) {
      console.error('Failed to delete todo:', err);
    }
  };

  if (!user) {
    return <div>Please login to view todos.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Todo List</h2>

      <form onSubmit={addTodo} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add
        </button>
      </form>

      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 p-4 bg-white rounded-lg shadow"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo)}
                className="w-5 h-5"
              />
              {editingId === todo.id ? (
                <>
                  <input
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded"
                    autoFocus
                  />
                  <button
                    onClick={saveEdit}
                    className="text-green-600 hover:text-green-800"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span
                    className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : ''}`}
                  >
                    {todo.title}
                  </span>
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
