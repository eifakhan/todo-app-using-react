import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { HiPlus } from 'react-icons/hi';
import { useTodos } from '../hooks/useTodos';

const PRIORITIES = [
  { value: 'low',    label: 'Low',    color: 'text-success border-success/40 bg-success/10' },
  { value: 'medium', label: 'Medium', color: 'text-warning border-warning/40 bg-warning/10' },
  { value: 'high',   label: 'High',   color: 'text-danger border-danger/40 bg-danger/10'   },
];

const CATEGORIES = [
  { value: 'work',     label: '💼 Work'     },
  { value: 'personal', label: '👤 Personal' },
  { value: 'health',   label: '💪 Health'   },
  { value: 'other',    label: '📌 Other'    },
];

function TodoForm() {
  const { addTodo } = useTodos();
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { text: '', priority: 'medium', category: 'personal' },
  });

  const selectedPriority = watch('priority');
  const selectedCategory = watch('category');

  const onSubmit = (data) => {
    addTodo(data.text.trim(), data.priority, data.category);
    reset();
  };

  return (
    <motion.div
      className="card p-4 mb-4"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <p className="tag mb-3">NEW TASK</p>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Text input */}
        <div className={`flex items-center gap-3 border-b pb-3 mb-4 ${errors.text ? 'border-danger' : 'border-border'}`}>
          <input
            className="input-base text-base font-medium"
            placeholder="What needs to be done?"
            autoComplete="off"
            {...register('text', {
              required: 'Task cannot be empty',
              maxLength: { value: 200, message: 'Max 200 characters' },
            })}
          />
          <motion.button
            type="submit"
            className="btn-accent flex items-center gap-1.5 text-sm px-3 py-2 flex-shrink-0"
            whileTap={{ scale: 0.95 }}
          >
            <HiPlus className="text-base" />
            Add
          </motion.button>
        </div>
        {errors.text && (
          <p className="text-danger text-xs font-mono mb-3">{errors.text.message}</p>
        )}

        {/* Priority */}
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <span className="font-mono text-[10px] text-muted tracking-widest uppercase">Priority</span>
          <div className="flex gap-2">
            {PRIORITIES.map(p => (
              <label key={p.value} className="cursor-pointer">
                <input type="radio" className="hidden" value={p.value} {...register('priority')} />
                <span className={`inline-block text-[11px] font-mono px-2.5 py-1 rounded-full border transition-all
                  ${selectedPriority === p.value ? p.color : 'text-muted border-border hover:border-faint'}`}>
                  {p.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Category */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-mono text-[10px] text-muted tracking-widest uppercase">Category</span>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(c => (
              <label key={c.value} className="cursor-pointer">
                <input type="radio" className="hidden" value={c.value} {...register('category')} />
                <span className={`inline-block text-[11px] font-mono px-2.5 py-1 rounded-full border transition-all
                  ${selectedCategory === c.value
                    ? 'text-accent border-accent/40 bg-accent/10'
                    : 'text-muted border-border hover:border-faint'
                  }`}>
                  {c.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </form>
    </motion.div>
  );
}

export default TodoForm;
