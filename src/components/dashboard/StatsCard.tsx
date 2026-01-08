import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: 'purple' | 'green' | 'blue' | 'orange';
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color }) => {
  const colorClasses = {
    purple: 'border-purple-500 text-purple-500',
    green: 'border-green-500 text-green-500',
    blue: 'border-blue-500 text-blue-500',
    orange: 'border-orange-500 text-orange-500'
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <Icon className={`w-12 h-12 ${colorClasses[color]}`} />
      </div>
    </div>
  );
};