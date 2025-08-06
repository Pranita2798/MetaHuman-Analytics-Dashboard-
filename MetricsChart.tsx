import React from 'react';
import { SystemMetrics } from '../types/metrics';

interface MetricsChartProps {
  data: SystemMetrics[];
  metric: keyof Omit<SystemMetrics, 'timestamp'>;
  title: string;
  color: string;
}

export const MetricsChart: React.FC<MetricsChartProps> = ({
  data,
  metric,
  title,
  color,
}) => {
  const maxValue = 100;
  const chartHeight = 200;
  const chartWidth = 400;

  const createPath = () => {
    if (data.length < 2) return '';

    const points = data.map((point, index) => {
      const x = (index / (data.length - 1)) * chartWidth;
      const y = chartHeight - (point[metric] / maxValue) * chartHeight;
      return `${x},${y}`;
    });

    return `M ${points.join(' L ')}`;
  };

  const createArea = () => {
    if (data.length < 2) return '';

    const points = data.map((point, index) => {
      const x = (index / (data.length - 1)) * chartWidth;
      const y = chartHeight - (point[metric] / maxValue) * chartHeight;
      return `${x},${y}`;
    });

    return `M 0,${chartHeight} L ${points.join(' L ')} L ${chartWidth},${chartHeight} Z`;
  };

  const currentValue = data[data.length - 1]?.[metric] || 0;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">
            {currentValue.toFixed(1)}%
          </div>
          <div className="text-sm text-gray-400">Current</div>
        </div>
      </div>
      
      <div className="relative">
        <svg
          width="100%"
          height={chartHeight}
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="overflow-visible"
        >
          <defs>
            <linearGradient id={`gradient-${metric}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0.05" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((value) => {
            const y = chartHeight - (value / maxValue) * chartHeight;
            return (
              <g key={value}>
                <line
                  x1="0"
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="rgba(156, 163, 175, 0.1)"
                  strokeWidth="1"
                />
                <text
                  x="-5"
                  y={y + 4}
                  fill="rgba(156, 163, 175, 0.6)"
                  fontSize="12"
                  textAnchor="end"
                >
                  {value}%
                </text>
              </g>
            );
          })}
          
          {/* Area fill */}
          <path
            d={createArea()}
            fill={`url(#gradient-${metric})`}
          />
          
          {/* Line */}
          <path
            d={createPath()}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};