import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, PieChart, WalletCards, Target, Receipt, Settings, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: WalletCards, label: 'Transactions', path: '/transactions' },
  { icon: PieChart, label: 'Analytics', path: '/analytics' },
  { icon: Target, label: 'Budgets', path: '/budgets' },
  { icon: Receipt, label: 'Goals', path: '/goals' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-panel border-l-0 rounded-l-none flex flex-col justify-between z-50">
      <div>
        <div className="flex items-center gap-3 px-4 py-6 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-neonBlue to-neonPurple flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-white/80 rounded-full border-t-transparent"
            />
          </div>
          <h1 className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            ANTI<span className="text-neonBlue">GRAVITY</span>
          </h1>
        </div>

        <nav className="space-y-2 px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 relative group",
                isActive 
                  ? "bg-white/10 text-neonBlue shadow-[inset_4px_0_0_rgba(0,240,255,1)]" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn("w-5 h-5", isActive ? "text-neonBlue" : "group-hover:text-neonBlue transition-colors")} />
                  <span className="font-medium">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white/5 rounded-xl -z-10"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4">
        <button className="flex items-center gap-4 px-4 py-3 w-full rounded-xl text-gray-400 hover:text-accentRed hover:bg-accentRed/10 transition-all duration-300">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
