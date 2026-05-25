import React from 'react';
import { motion } from 'framer-motion';
import {
  SiReact, SiTailwindcss, SiFramer, SiReactrouter, SiAxios
} from 'react-icons/si';
import { HiOutlineCode } from 'react-icons/hi';

const TECH = [
  { Icon: SiReact,       name: 'React 18',        desc: 'UI framework with hooks & context' },
  { Icon: SiTailwindcss, name: 'Tailwind CSS',     desc: 'Utility-first styling' },
  { Icon: SiFramer,      name: 'Framer Motion',    desc: 'Smooth animations & transitions' },
  { Icon: SiReactrouter, name: 'React Router v6',  desc: 'Client-side navigation' },
  { Icon: SiAxios,       name: 'Axios',            desc: 'HTTP client (ready to use)' },
  { Icon: HiOutlineCode, name: 'React Hook Form',  desc: 'Performant form handling' },
];

function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="tag mb-2">ABOUT</p>
        <h2 className="text-4xl font-extrabold tracking-tight mb-1">
          Stack<span className="text-accent">.</span>
        </h2>
        <p className="font-mono text-xs text-muted italic mb-8">
          Built with modern React ecosystem packages.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {TECH.map(({ Icon, name, desc }) => (
            <div key={name} className="card p-4 flex items-start gap-3 hover:border-border/80 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-surface2 flex items-center justify-center flex-shrink-0">
                <Icon className="text-accent text-lg" />
              </div>
              <div>
                <div className="font-semibold text-sm text-white">{name}</div>
                <div className="font-mono text-[11px] text-muted mt-0.5">{desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="card p-5">
          <p className="tag mb-3">FEATURES</p>
          <ul className="space-y-2 font-mono text-xs text-muted">
            {[
              '✦ Add tasks with priority (Low / Medium / High) and category',
              '✦ Inline edit with React Hook Form validation',
              '✦ Filter by status & category, sort by 4 options',
              '✦ Animated list with Framer Motion',
              '✦ Toast notifications via React Hot Toast',
              '✦ Multi-page app with React Router',
              '✦ Stats page with animated progress bars',
              '✦ Auto-save to localStorage — persists on refresh',
              '✦ date-fns for human-readable timestamps',
              '✦ Axios ready for connecting to a backend API',
            ].map(f => (
              <li key={f} className="leading-relaxed">{f}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default AboutPage;
