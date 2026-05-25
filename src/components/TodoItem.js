import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { HiOutlinePencil, HiOutlineTrash, HiCheck, HiX } from 'react-icons/hi';
import { useTodos } from '../hooks/useTodos';

const PRIORITY_STYLES = {
  low:    { bar: 'bg-success', text: 'text-success', badge: 'bg-success/10 text-success border-success/20' },
  medium: { bar: 'bg-warning', text: 'text-warning', badge: 'bg-warning/10 text-warning border-warning/20' },
  high:   { bar: 'bg-danger',  text: 'text-danger',  badge: 'bg-danger/10  text-danger  border-danger/20'  },
};

const CATEGORY_ICONS = { work: '💼', personal: '👤', health: '💪', other: '📌' };

function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo, getTimeAgo } = useTodos();
  const [editing, setEditing] = useState(false);
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { text: todo.text, priority: todo.priority, category: todo.category },
  });

  const onEditSubmit = (data) => {
    if (data.text.trim()) {
      editTodo(todo.id, data.text.trim(), data.priority, data.category);
    }
    setEditing(false);
  };

  const cancelEdit = () => { reset(); setEditing(false); };
  const ps = PRIORITY_STYLES[todo.priority];

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: todo.completed ? 0.45 : 1, y: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.2 }}
      className="card flex overflow-hidden group"
    >
      {/* Priority stripe */}
      <div className={`w-1 flex-shrink-0 ${ps.bar}`} />

      <div className="flex-1 p-3.5 min-w-0">
        <AnimatePresence mode="wait">
          {editing ? (
            <motion.form
              key="edit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit(onEditSubmit)}
              className="flex flex-col gap-2"
            >
              <input
                autoFocus
                className="input-base border-b border-accent pb-1 text-sm"
                maxLength={200}
                {...register('text', { required: true })}
              />
              <div className="flex items-center gap-4 flex-wrap">
                <select className="bg-surface2 border border-border text-muted font-mono text-[11px] rounded px-2 py-1 outline-none"
                  {...register('priority')}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <select className="bg-surface2 border border-border text-muted font-mono text-[11px] rounded px-2 py-1 outline-none"
                  {...register('category')}>
                  <option value="work">Work</option>
                  <option value="personal">Personal</option>
                  <option value="health">Health</option>
                  <option value="other">Other</option>
                </select>
                <div className="flex gap-2 ml-auto">
                  <button type="submit" className="btn-ghost flex items-center gap-1 text-accent border-accent/40">
                    <HiCheck /> Save
                  </button>
                  <button type="button" onClick={cancelEdit} className="btn-ghost flex items-center gap-1">
                    <HiX /> Cancel
                  </button>
                </div>
              </div>
            </motion.form>
          ) : (
            <motion.div key="view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Top row */}
              <div className="flex items-start gap-3">
                {/* Checkbox */}
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-5 h-5 mt-0.5 flex-shrink-0 rounded border-2 flex items-center justify-center transition-all
                    ${todo.completed ? 'bg-accent border-accent' : 'border-border hover:border-accent'}`}
                >
                  {todo.completed && <HiCheck className="text-bg text-xs" />}
                </button>

                {/* Text */}
                <span className={`flex-1 text-sm font-medium leading-relaxed ${todo.completed ? 'line-through text-muted' : 'text-white'}`}>
                  {todo.text}
                </span>

                {/* Actions */}
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  {!todo.completed && (
                    <button onClick={() => setEditing(true)}
                      className="w-7 h-7 rounded-lg border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 transition-all">
                      <HiOutlinePencil className="text-sm" />
                    </button>
                  )}
                  <button onClick={() => deleteTodo(todo.id)}
                    className="w-7 h-7 rounded-lg border border-border flex items-center justify-center text-muted hover:text-danger hover:border-danger/40 transition-all">
                    <HiOutlineTrash className="text-sm" />
                  </button>
                </div>
              </div>

              {/* Meta row */}
              <div className="flex items-center gap-2 mt-2 ml-8 flex-wrap">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${ps.badge}`}>
                  {todo.priority}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-border text-muted bg-surface2">
                  {CATEGORY_ICONS[todo.category]} {todo.category}
                </span>
                <span className="text-[10px] font-mono text-faint ml-auto">
                  {getTimeAgo(todo.createdAt)}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

export default TodoItem;
