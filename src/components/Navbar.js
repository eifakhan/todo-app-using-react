import React from 'react';
import { NavLink } from 'react-router-dom';
import { RiCheckboxMultipleLine } from 'react-icons/ri';
import { HiOutlineHome, HiOutlineChartBar, HiOutlineInformationCircle } from 'react-icons/hi';
import { useTodos } from '../hooks/useTodos';

const links = [
  { to: '/',       label: 'Tasks',  Icon: HiOutlineHome },
  { to: '/stats',  label: 'Stats',  Icon: HiOutlineChartBar },
  { to: '/about',  label: 'About',  Icon: HiOutlineInformationCircle },
];

function Navbar() {
  const { stats } = useTodos();

  return (
    <nav className="sticky top-0 z-50 bg-bg border-b border-border">
      <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <RiCheckboxMultipleLine className="text-accent text-xl" />
          <span className="font-bold text-lg tracking-tight">
            TODO<span className="text-accent">.</span>
          </span>
          {stats.active > 0 && (
            <span className="bg-accent text-bg text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full">
              {stats.active}
            </span>
          )}
        </div>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {links.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all
                ${isActive
                  ? 'bg-surface2 text-accent border border-border'
                  : 'text-muted hover:text-white'
                }`
              }
            >
              <Icon className="text-sm" />
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
