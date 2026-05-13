import React from 'react';
import { PieChart as RePieChart, Pie, Cell, ResponsiveContainer, Tooltip as ReTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { BrainCircuit, TrendingDown } from 'lucide-react';

const categoryData = [
  { name: 'Food & Dining', value: 35 },
  { name: 'Transport', value: 20 },
  { name: 'Shopping', value: 15 },
  { name: 'Entertainment', value: 15 },
  { name: 'Bills & Utilities', value: 15 },
];

const COLORS = ['#00f0ff', '#b026ff', '#39ff14', '#ff003c', '#ff7300'];

const weeklyData = [
  { day: 'Mon', spent: 120 },
  { day: 'Tue', spent: 200 },
  { day: 'Wed', spent: 150 },
  { day: 'Thu', spent: 80 },
  { day: 'Fri', spent: 250 },
  { day: 'Sat', spent: 300 },
  { day: 'Sun', spent: 190 },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Analytics</h2>
        <p className="text-gray-400">Deep dive into your spending habits.</p>
      </div>

      {/* AI Assistant Insight */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel border-neonPurple/30 relative overflow-hidden"
      >
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-neonPurple/10 rounded-full blur-3xl" />
        <div className="flex items-start gap-4">
          <div className="p-3 bg-neonPurple/20 rounded-xl text-neonPurple">
            <BrainCircuit className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-neonPurple mb-1">AI Financial Analysis</h3>
            <p className="text-gray-300 mb-3 text-sm leading-relaxed">
              Based on your last 30 days, your entertainment spending has increased by 42%. 
              We recommend setting a strict budget of ₹4,000 for entertainment this month to stay on track for your vacation goal.
            </p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-neonPurple/20 text-neonPurple rounded-lg text-sm font-medium hover:bg-neonPurple/30 transition-colors">
                Apply Recommended Budget
              </button>
              <button className="px-4 py-2 bg-white/5 text-white rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                View Detailed Report
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Breakdown */}
        <div className="glass-panel">
          <h3 className="text-lg font-semibold mb-6">Spending Categories</h3>
          <div className="h-64 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ReTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </RePieChart>
            </ResponsiveContainer>
            {/* Center text */}
            <div className="absolute text-center">
              <p className="text-sm text-gray-400">Total Spent</p>
              <p className="text-xl font-bold text-white">₹32,450</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            {categoryData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-sm text-gray-300">{item.name}</span>
                <span className="text-sm font-medium ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Spending */}
        <div className="glass-panel">
          <h3 className="text-lg font-semibold mb-6 flex justify-between items-center">
            <span>Weekly Spending</span>
            <span className="text-sm text-accentGreen flex items-center bg-accentGreen/10 px-2 py-1 rounded-md">
              <TrendingDown className="w-4 h-4 mr-1" />
              -12% vs last week
            </span>
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <ReTooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: 'rgba(0, 240, 255, 0.2)', borderRadius: '8px' }}
                />
                <Bar dataKey="spent" fill="#00f0ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
