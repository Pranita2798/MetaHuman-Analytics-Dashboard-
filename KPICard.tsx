import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  status?: 'good' | 'warning' | 'critical';
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  unit = '',
  change,
  trend = 'neutral',
  status = 'good',
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />;
      case 'down':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Minus className="w-4 h-4" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'warning':
        return 'border-yellow-500/50 bg-yellow-500/10';
      case 'critical':
        return 'border-red-500/50 bg-red-500/10';
      default:
        return 'border-cyan-500/50 bg-cyan-500/10';
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return status === 'critical' ? 'text-red-400' : 'text-green-400';
      case 'down':
        return status === 'good' ? 'text-red-400' : 'text-green-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-lg border-2 ${getStatusColor()} p-6 transition-all duration-200 hover:scale-105`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-300 uppercase tracking-wide">
            {title}
          </p>
          <div className="mt-2 flex items-baseline">
            <p className="text-2xl font-bold text-white">
              {typeof value === 'number' ? value.toFixed(2) : value}
            </p>
            {unit && <span className="ml-1 text-sm text-gray-400">{unit}</span>}
          </div>
        </div>
        {change !== undefined && (
          <div className={`flex items-center space-x-1 ${getTrendColor()}`}>
            {getTrendIcon()}
            <span className="text-sm font-medium">
              {Math.abs(change).toFixed(1)}%
            </span>
          </div>
        )}
      </div>
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full" />
    </div>
  );
};