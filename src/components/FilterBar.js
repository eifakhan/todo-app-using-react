import React from 'react';
import { HiOutlineTrash } from 'react-icons/hi';
import { useTodos } from '../hooks/useTodos';

const FILTERS = ['all', 'active', 'completed'];
const SORTS   = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'alpha',  label: 'A → Z'        },
  { value: 'priority', label: 'By priority' },
];
const CATEGORIES = ['all', 'work', 'personal', 'health', 'other'];

function FilterBar({ filter, setFilter, sortBy, setSortBy, categoryFilter, setCategoryFilter }) {
  const { stats, clearCompleted } = useTodos();

  return (
    <div className="card p-3 mb-4 flex flex-col gap-3">
      {/* Filter tabs */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex bg-surface2 rounded-lg p-1 gap-0.5">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-md text-[11px] font-mono capitalize transition-all
                ${filter === f ? 'bg-border text-accent' : 'text-muted hover:text-white'}`}
            >
              {f} {f === 'active' && stats.active > 0 && `(${stats.active})`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="bg-surface2 border border-border text-muted font-mono text-[11px] rounded-lg px-2.5 py-1.5 outline-none focus:border-accent/50 transition-colors"
          >
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>

          {stats.completed > 0 && (
            <button
              onClick={clearCompleted}
              className="flex items-center gap-1.5 text-[11px] font-mono text-muted border border-border rounded-lg px-2.5 py-1.5 hover:text-danger hover:border-danger/40 transition-all"
            >
              <HiOutlineTrash className="text-sm" />
              Clear done
            </button>
          )}
        </div>
      </div>

      {/* Category filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-mono text-[10px] text-muted tracking-widest uppercase">Category:</span>
        <div className="flex gap-1.5 flex-wrap">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border transition-all capitalize
                ${categoryFilter === c
                  ? 'border-accent/40 bg-accent/10 text-accent'
                  : 'border-border text-muted hover:text-white'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
