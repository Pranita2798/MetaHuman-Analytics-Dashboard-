import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { KPICard } from './components/KPICard';
import { MetricsChart } from './components/MetricsChart';
import { ServiceStatus } from './components/ServiceStatus';
import { AlertPanel } from './components/AlertPanel';
import { DataGenerator } from './utils/dataGenerator';
import { SystemMetrics, KPIMetrics, ServiceHealth, Alert } from './types/metrics';

function App() {
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics[]>([]);
  const [kpiMetrics, setKPIMetrics] = useState<KPIMetrics | null>(null);
  const [serviceHealth, setServiceHealth] = useState<ServiceHealth[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const dataGenerator = DataGenerator.getInstance();

  useEffect(() => {
    // Initialize data
    setServiceHealth(dataGenerator.generateServiceHealth());
    
    // Set up real-time updates
    const interval = setInterval(() => {
      // Update system metrics
      const newMetrics = dataGenerator.generateSystemMetrics();
      setSystemMetrics(dataGenerator.getSystemHistory());
      
      // Update KPI metrics
      setKPIMetrics(dataGenerator.generateKPIMetrics());
      
      // Generate alerts occasionally
      const newAlert = dataGenerator.generateAlert();
      if (newAlert) {
        setAlerts(prev => [newAlert, ...prev]);
      }
      
      // Update service health less frequently
      if (Math.random() > 0.9) {
        setServiceHealth(dataGenerator.generateServiceHealth());
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    );
  };

  const getTrendStatus = (value: number, threshold: number, inverted = false): 'good' | 'warning' | 'critical' => {
    if (inverted) {
      if (value < threshold * 0.5) return 'good';
      if (value < threshold) return 'warning';
      return 'critical';
    }
    
    if (value > threshold) return 'good';
    if (value > threshold * 0.8) return 'warning';
    return 'critical';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* KPI Cards */}
        {kpiMetrics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <KPICard
              title="System Uptime"
              value={kpiMetrics.uptime}
              unit="%"
              trend="up"
              status={getTrendStatus(kpiMetrics.uptime, 99)}
            />
            <KPICard
              title="Response Time"
              value={kpiMetrics.responseTime.toFixed(0)}
              unit="ms"
              trend="down"
              status={getTrendStatus(kpiMetrics.responseTime, 200, true)}
            />
            <KPICard
              title="Active Connections"
              value={kpiMetrics.activeConnections.toLocaleString()}
              trend="up"
            />
            <KPICard
              title="Error Rate"
              value={kpiMetrics.errorRate.toFixed(2)}
              unit="%"
              trend="down"
              status={getTrendStatus(kpiMetrics.errorRate, 1, true)}
            />
            <KPICard
              title="Throughput"
              value={kpiMetrics.throughput.toLocaleString()}
              unit="req/s"
              trend="up"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* System Metrics Charts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <MetricsChart
              data={systemMetrics}
              metric="cpu"
              title="CPU Usage"
              color="#00D9FF"
            />
            <MetricsChart
              data={systemMetrics}
              metric="memory"
              title="Memory Usage"
              color="#FF6B35"
            />
            <MetricsChart
              data={systemMetrics}
              metric="disk"
              title="Disk Usage"
              color="#39FF14"
            />
            <MetricsChart
              data={systemMetrics}
              metric="network"
              title="Network Usage"
              color="#FF1744"
            />
          </div>

          {/* Service Status and Alerts */}
          <div className="space-y-6">
            <ServiceStatus services={serviceHealth} />
            <AlertPanel alerts={alerts} onDismiss={handleDismissAlert} />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-12 pt-8 border-t border-gray-800">
          <p>MetaHuman Analytics Dashboard - Real-time System Monitoring</p>
          <p className="mt-1">Powered by Grafana-inspired visualizations and InfluxDB-style metrics</p>
        </footer>
      </main>
    </div>
  );
}

export default App;