import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import FilterBar from '../components/FilterBar';
import { useTodos } from '../hooks/useTodos';

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

function HomePage() {
  const { todos, stats } = useTodos();
  const [filter, setFilter]               = useState('all');
  const [sortBy, setSortBy]               = useState('newest');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filtered = todos
    .filter(t => {
      if (filter === 'active')    return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    })
    .filter(t => categoryFilter === 'all' || t.category === categoryFilter)
    .sort((a, b) => {
      if (sortBy === 'newest')   return b.createdAt - a.createdAt;
      if (sortBy === 'oldest')   return a.createdAt - b.createdAt;
      if (sortBy === 'alpha')    return a.text.localeCompare(b.text);
      if (sortBy === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      return 0;
    });

  const pct = stats.completionRate;

  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      {/* Header */}
      <motion.div className="mb-8" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="tag mb-2">PRODUCTIVITY</p>
        <h1 className="text-6xl font-extrabold tracking-tighter leading-none mb-2">
          TODO<span className="text-accent">.</span>
        </h1>
        <p className="font-mono text-xs text-muted italic">Get things done — one task at a time.</p>

        {/* Progress bar */}
        {stats.total > 0 && (
          <div className="mt-5 flex items-center gap-3">
            <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-accent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
            <span className="font-mono text-[11px] text-muted">{pct}% done</span>
          </div>
        )}

        {/* Quick stats */}
        {stats.total > 0 && (
          <div className="mt-4 flex gap-4">
            {[
              { label: 'Total',     value: stats.total,     accent: false },
              { label: 'Remaining', value: stats.active,    accent: true  },
              { label: 'Completed', value: stats.completed, accent: false },
            ].map(s => (
              <div key={s.label} className="flex items-baseline gap-1.5">
                <span className={`text-2xl font-bold tracking-tight ${s.accent ? 'text-accent' : 'text-white'}`}>
                  {s.value}
                </span>
                <span className="font-mono text-[10px] text-muted uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Form */}
      <TodoForm />

      {/* Filters */}
      <FilterBar
        filter={filter} setFilter={setFilter}
        sortBy={sortBy} setSortBy={setSortBy}
        categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter}
      />

      {/* List */}
      {filtered.length === 0 ? (
        <motion.div
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-4xl mb-3 opacity-30">✦</div>
          <p className="font-mono text-sm text-muted italic">
            {todos.length === 0 ? 'No tasks yet. Add one above!' : 'Nothing matches this filter.'}
          </p>
        </motion.div>
      ) : (
        <ul className="flex flex-col gap-2">
          <AnimatePresence>
            {filtered.map(todo => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

export default HomePage;
