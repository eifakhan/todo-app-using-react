import React from 'react';
import { motion } from 'framer-motion';
import { useTodos } from '../hooks/useTodos';

function Bar({ label, value, max, color }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[11px] text-muted w-20 shrink-0 capitalize">{label}</span>
      <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      </div>
      <span className="font-mono text-[11px] text-muted w-6 text-right">{value}</span>
    </div>
  );
}

function StatCard({ label, value, sub }) {
  return (
    <div className="card p-5">
      <div className="text-4xl font-extrabold tracking-tight text-accent">{value}</div>
      <div className="font-semibold text-white mt-1">{label}</div>
      {sub && <div className="font-mono text-[11px] text-muted mt-0.5">{sub}</div>}
    </div>
  );
}

function StatsPage() {
  const { stats } = useTodos();

  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="tag mb-2">OVERVIEW</p>
        <h2 className="text-4xl font-extrabold tracking-tight mb-1">
          Stats<span className="text-accent">.</span>
        </h2>
        <p className="font-mono text-xs text-muted italic mb-8">Your productivity at a glance.</p>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <StatCard label="Total Tasks"    value={stats.total}           sub="all time" />
          <StatCard label="Active"         value={stats.active}          sub="remaining" />
          <StatCard label="Completed"      value={stats.completed}       sub="finished" />
          <StatCard label="Completion"     value={`${stats.completionRate}%`} sub="rate" />
        </div>

        {/* By priority */}
        <div className="card p-5 mb-4">
          <p className="tag mb-4">BY PRIORITY</p>
          <div className="flex flex-col gap-3">
            <Bar label="High"   value={stats.byPriority.high}   max={stats.total} color="bg-danger" />
            <Bar label="Medium" value={stats.byPriority.medium} max={stats.total} color="bg-warning" />
            <Bar label="Low"    value={stats.byPriority.low}    max={stats.total} color="bg-success" />
          </div>
        </div>

        {/* By category */}
        <div className="card p-5">
          <p className="tag mb-4">BY CATEGORY</p>
          <div className="flex flex-col gap-3">
            <Bar label="💼 Work"     value={stats.byCategory.work}     max={stats.total} color="bg-accent" />
            <Bar label="👤 Personal" value={stats.byCategory.personal} max={stats.total} color="bg-accent/70" />
            <Bar label="💪 Health"   value={stats.byCategory.health}   max={stats.total} color="bg-accent/50" />
            <Bar label="📌 Other"    value={stats.byCategory.other}    max={stats.total} color="bg-accent/30" />
          </div>
        </div>

        {stats.total === 0 && (
          <p className="text-center font-mono text-sm text-muted italic mt-10">
            No data yet — add some tasks first!
          </p>
        )}
      </motion.div>
    </div>
  );
}

export default StatsPage;
