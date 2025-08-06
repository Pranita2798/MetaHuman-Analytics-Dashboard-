import React from 'react';
import { Activity, Database, Wifi, Server } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Server className="w-8 h-8 text-cyan-400" />
              <div>
                <h1 className="text-xl font-bold text-white">MetaHuman Analytics</h1>
                <p className="text-sm text-gray-400">System Performance Dashboard</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-medium">Live</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-cyan-400">
                <Activity className="w-4 h-4" />
                <span className="text-sm">Monitoring</span>
              </div>
              <div className="flex items-center space-x-1 text-cyan-400">
                <Database className="w-4 h-4" />
                <span className="text-sm">InfluxDB</span>
              </div>
              <div className="flex items-center space-x-1 text-cyan-400">
                <Wifi className="w-4 h-4" />
                <span className="text-sm">Real-time</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};