
import React from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign, Gift, TrendingUp } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  type: 'balance' | 'profit' | 'bonus';
  trend?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, type, trend }) => {
  const icons = {
    balance: <DollarSign size={20} className="text-teal-600" />,
    profit: <TrendingUp size={20} className="text-green-600" />,
    bonus: <Gift size={20} className="text-blue-600" />,
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1 flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mr-2"></span>
            {title}
          </p>
          <h3 className="text-3xl font-bold text-gray-900 mb-2">{value}</h3>
          {subtitle && (
            <button className="text-xs text-teal-600 font-medium hover:underline flex items-center">
              {subtitle} {subtitle === 'Deposit' && '-'}
            </button>
          )}
        </div>
        <div className="p-3 bg-gray-50 rounded-xl group-hover:scale-110 transition-transform">
          {icons[type]}
        </div>
      </div>
      
      {trend !== undefined && (
        <div className="mt-4 flex items-center">
          <span className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
            trend >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
          }`}>
            {trend >= 0 ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
            {Math.abs(trend)}%
          </span>
          <span className="text-xs text-gray-400 ml-2">since last week</span>
        </div>
      )}

      {/* Background Decorative Element */}
      <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        {icons[type]}
      </div>
    </div>
  );
};

export default StatCard;
