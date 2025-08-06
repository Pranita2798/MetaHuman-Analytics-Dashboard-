import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Clock } from 'lucide-react';
import { ServiceHealth } from '../types/metrics';

interface ServiceStatusProps {
  services: ServiceHealth[];
}

export const ServiceStatus: React.FC<ServiceStatusProps> = ({ services }) => {
  const getStatusIcon = (status: ServiceHealth['status']) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      case 'critical':
        return <XCircle className="w-5 h-5 text-red-400" />;
    }
  };

  const getStatusColor = (status: ServiceHealth['status']) => {
    switch (status) {
      case 'healthy':
        return 'border-green-500/50 bg-green-500/10';
      case 'warning':
        return 'border-yellow-500/50 bg-yellow-500/10';
      case 'critical':
        return 'border-red-500/50 bg-red-500/10';
    }
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Clock className="w-5 h-5 mr-2 text-cyan-400" />
        Service Health
      </h3>
      
      <div className="space-y-3">
        {services.map((service) => (
          <div
            key={service.name}
            className={`rounded-lg border p-4 transition-all duration-200 hover:scale-[1.02] ${getStatusColor(service.status)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getStatusIcon(service.status)}
                <div>
                  <h4 className="font-medium text-white">{service.name}</h4>
                  <p className="text-sm text-gray-400">
                    Uptime: {service.uptime.toFixed(2)}%
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-white">
                  {service.responseTime.toFixed(0)}ms
                </div>
                <div className="text-xs text-gray-400">
                  {service.lastCheck.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};