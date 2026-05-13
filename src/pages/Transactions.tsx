import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowUpRight, ArrowDownRight, MoreVertical, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const transactions = [
  { id: 1, name: 'Spotify Premium', category: 'Entertainment', date: '13 May 2026', time: '10:24 AM', amount: -119, type: 'expense', status: 'completed' },
  { id: 2, name: 'Salary Deposit', category: 'Income', date: '12 May 2026', time: '09:00 AM', amount: 85000, type: 'income', status: 'completed' },
  { id: 3, name: 'Uber Ride', category: 'Transport', date: '12 May 2026', time: '06:30 PM', amount: -450, type: 'expense', status: 'completed' },
  { id: 4, name: 'Grocery Market', category: 'Food', date: '11 May 2026', time: '02:15 PM', amount: -3200, type: 'expense', status: 'completed' },
  { id: 5, name: 'Netflix Subscription', category: 'Entertainment', date: '10 May 2026', time: '08:00 AM', amount: -649, type: 'expense', status: 'completed' },
  { id: 6, name: 'Freelance Project', category: 'Income', date: '08 May 2026', time: '04:20 PM', amount: 15000, type: 'income', status: 'completed' },
  { id: 7, name: 'Electric Bill', category: 'Bills', date: '05 May 2026', time: '11:00 AM', amount: -1850, type: 'expense', status: 'completed' },
];

export default function Transactions() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Transactions</h2>
          <p className="text-gray-400">View and manage all your financial activities.</p>
        </div>
        <button className="btn-glow flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Transaction
        </button>
      </div>

      <div className="glass-panel">
        
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search transactions..."
              className="glass-input pl-10 h-10 w-full"
            />
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <button className="glass-card flex items-center gap-2 px-4 py-2 h-10">
              <Filter className="w-4 h-4 text-neonBlue" />
              <span className="text-sm font-medium">Filter</span>
            </button>
            <select className="glass-card h-10 px-4 outline-none text-sm font-medium">
              <option>All Types</option>
              <option>Income</option>
              <option>Expense</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-sm">
                <th className="pb-3 font-medium">Transaction</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Date & Time</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Amount</th>
                <th className="pb-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={tx.id} 
                  className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center shadow-lg",
                        tx.type === 'income' ? "bg-accentGreen/10 text-accentGreen shadow-accentGreen/20" : "bg-white/5 text-gray-300"
                      )}>
                        {tx.type === 'income' ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                      </div>
                      <span className="font-medium text-white">{tx.name}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="text-sm text-gray-300 bg-white/5 px-2 py-1 rounded-md">{tx.category}</span>
                  </td>
                  <td className="py-4">
                    <p className="text-sm text-white">{tx.date}</p>
                    <p className="text-xs text-gray-500">{tx.time}</p>
                  </td>
                  <td className="py-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-accentGreen">
                      <div className="w-1.5 h-1.5 rounded-full bg-accentGreen"></div>
                      Completed
                    </span>
                  </td>
                  <td className={cn(
                    "py-4 text-right font-semibold",
                    tx.type === 'income' ? "text-accentGreen" : "text-white"
                  )}>
                    {tx.type === 'income' ? '+' : ''}{tx.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 text-gray-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination placeholder */}
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10 text-sm text-gray-400">
          <p>Showing 1 to 7 of 24 transactions</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white/5 rounded-md hover:bg-white/10 transition-colors disabled:opacity-50">Prev</button>
            <button className="px-3 py-1 bg-white/10 text-white rounded-md">1</button>
            <button className="px-3 py-1 bg-white/5 rounded-md hover:bg-white/10 transition-colors">2</button>
            <button className="px-3 py-1 bg-white/5 rounded-md hover:bg-white/10 transition-colors">3</button>
            <button className="px-3 py-1 bg-white/5 rounded-md hover:bg-white/10 transition-colors">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}
