import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos-v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('todos-v2', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text, priority, category) => {
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,       // low | medium | high
      category,       // work | personal | health | other
      createdAt: Date.now(),
      completedAt: null,
    };
    setTodos(prev => [newTodo, ...prev]);
    toast.success('Task added!');
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? Date.now() : null }
          : t
      )
    );
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
    toast.error('Task deleted');
  }, []);

  const editTodo = useCallback((id, text, priority, category) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, text, priority, category } : t)
    );
    toast.success('Task updated!');
  }, []);

  const clearCompleted = useCallback(() => {
    const count = todos.filter(t => t.completed).length;
    setTodos(prev => prev.filter(t => !t.completed));
    toast.success(`Cleared ${count} completed task${count !== 1 ? 's' : ''}`);
  }, [todos]);

  const getTimeAgo = (ts) => formatDistanceToNow(new Date(ts), { addSuffix: true });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
    byPriority: {
      high:   todos.filter(t => t.priority === 'high').length,
      medium: todos.filter(t => t.priority === 'medium').length,
      low:    todos.filter(t => t.priority === 'low').length,
    },
    byCategory: {
      work:     todos.filter(t => t.category === 'work').length,
      personal: todos.filter(t => t.category === 'personal').length,
      health:   todos.filter(t => t.category === 'health').length,
      other:    todos.filter(t => t.category === 'other').length,
    },
    completionRate: todos.length === 0 ? 0 : Math.round((todos.filter(t => t.completed).length / todos.length) * 100),
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, getTimeAgo, stats }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be used within TodoProvider');
  return ctx;
}
