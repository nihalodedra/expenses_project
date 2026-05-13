import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, IndianRupee, TrendingUp, Sparkles, Plus } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: 'Mon', balance: 4000 },
  { name: 'Tue', balance: 3000 },
  { name: 'Wed', balance: 5000 },
  { name: 'Thu', balance: 2780 },
  { name: 'Fri', balance: 6890 },
  { name: 'Sat', balance: 6390 },
  { name: 'Sun', balance: 7490 },
];

const transactions = [
  { id: 1, name: 'Spotify Premium', category: 'Entertainment', date: 'Today, 10:24 AM', amount: -119, type: 'expense' },
  { id: 2, name: 'Salary Deposit', category: 'Income', date: 'Yesterday, 09:00 AM', amount: 85000, type: 'income' },
  { id: 3, name: 'Uber Ride', category: 'Transport', date: 'Yesterday, 06:30 PM', amount: -450, type: 'expense' },
  { id: 4, name: 'Grocery Market', category: 'Food', date: '11 May, 02:15 PM', amount: -3200, type: 'expense' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Overview</h2>
          <p className="text-gray-400">Welcome back, your financial status is looking great.</p>
        </div>
        <button className="btn-glow flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Transaction
        </button>
      </div>

      {/* AI Insights Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card bg-gradient-to-r from-neonBlue/10 to-transparent border-neonBlue/20 flex items-start gap-4 p-5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-neonBlue/10 rounded-full blur-3xl" />
        <div className="p-3 bg-neonBlue/20 rounded-xl text-neonBlue">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-neonBlue font-semibold text-lg flex items-center gap-2">
            AI Insight
            <span className="text-xs bg-neonBlue/20 px-2 py-0.5 rounded-full">New</span>
          </h4>
          <p className="text-gray-300 mt-1">You spent 18% more on food this month. Reducing food delivery could save you ₹2,400 this week.</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Balance */}
        <div className="glass-panel relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-neonBlue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="text-gray-400 font-medium mb-1">Total Balance</p>
          <div className="flex items-end gap-3 mb-4">
            <h3 className="text-3xl font-bold text-white flex items-center">
              <IndianRupee className="w-6 h-6 mr-1" />
              1,24,500
            </h3>
          </div>
          <div className="flex items-center text-accentGreen text-sm font-medium">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+12.5% vs last month</span>
          </div>
        </div>

        {/* Income */}
        <div className="glass-panel relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-accentGreen/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-1">
            <p className="text-gray-400 font-medium">Monthly Income</p>
            <div className="p-2 bg-accentGreen/10 rounded-lg text-accentGreen">
              <ArrowDownRight className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center mt-2">
            <IndianRupee className="w-5 h-5 mr-1" />
            85,000
          </h3>
          <div className="flex items-center text-accentGreen text-sm font-medium">
            <span>+5.2%</span>
          </div>
        </div>

        {/* Expenses */}
        <div className="glass-panel relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-accentRed/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-1">
            <p className="text-gray-400 font-medium">Monthly Expenses</p>
            <div className="p-2 bg-accentRed/10 rounded-lg text-accentRed">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center mt-2">
            <IndianRupee className="w-5 h-5 mr-1" />
            32,450
          </h3>
          <div className="flex items-center text-accentRed text-sm font-medium">
            <span>-2.1%</span>
          </div>
        </div>

        {/* Savings */}
        <div className="glass-panel relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-neonPurple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="text-gray-400 font-medium mb-1">Savings Goal</p>
          <h3 className="text-2xl font-bold text-white mb-4 mt-2">
            65%
          </h3>
          <div className="w-full bg-white/10 rounded-full h-2.5 mb-2">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "65%" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="bg-gradient-to-r from-neonPurple to-neonBlue h-2.5 rounded-full shadow-[0_0_10px_rgba(176,38,255,0.6)]"
            ></motion.div>
          </div>
          <p className="text-xs text-gray-400 text-right">Target: ₹2,00,000</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-panel">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Balance Overview</h3>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-gray-300 focus:outline-none focus:border-neonBlue">
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: 'rgba(0, 240, 255, 0.2)', borderRadius: '8px' }}
                  itemStyle={{ color: '#00f0ff' }}
                />
                <Area type="monotone" dataKey="balance" stroke="#00f0ff" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="glass-panel flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
            <button className="text-sm text-neonBlue hover:underline">View All</button>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {transactions.map((tx) => (
              <div key={tx.id} className="glass-card flex items-center justify-between p-3 hover:bg-white/5 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    tx.type === 'income' ? "bg-accentGreen/10 text-accentGreen" : "bg-white/5 text-gray-300"
                  )}>
                    {tx.type === 'income' ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-white">{tx.name}</p>
                    <p className="text-xs text-gray-400">{tx.category} • {tx.date}</p>
                  </div>
                </div>
                <div className={cn(
                  "font-semibold",
                  tx.type === 'income' ? "text-accentGreen" : "text-white"
                )}>
                  {tx.type === 'income' ? '+' : ''}{tx.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
