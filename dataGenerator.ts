import { SystemMetrics, KPIMetrics, ServiceHealth, Alert } from '../types/metrics';

export class DataGenerator {
  private static instance: DataGenerator;
  private systemHistory: SystemMetrics[] = [];
  private alertCounter = 0;

  static getInstance(): DataGenerator {
    if (!DataGenerator.instance) {
      DataGenerator.instance = new DataGenerator();
    }
    return DataGenerator.instance;
  }

  generateSystemMetrics(): SystemMetrics {
    const now = Date.now();
    const baseMetrics = {
      cpu: 45 + Math.sin(now / 10000) * 20 + Math.random() * 10,
      memory: 65 + Math.sin(now / 15000) * 15 + Math.random() * 8,
      disk: 30 + Math.sin(now / 20000) * 10 + Math.random() * 5,
      network: 25 + Math.sin(now / 8000) * 35 + Math.random() * 15,
    };

    const metrics: SystemMetrics = {
      timestamp: now,
      cpu: Math.max(0, Math.min(100, baseMetrics.cpu)),
      memory: Math.max(0, Math.min(100, baseMetrics.memory)),
      disk: Math.max(0, Math.min(100, baseMetrics.disk)),
      network: Math.max(0, Math.min(100, baseMetrics.network)),
    };

    this.systemHistory.push(metrics);
    if (this.systemHistory.length > 50) {
      this.systemHistory.shift();
    }

    return metrics;
  }

  getSystemHistory(): SystemMetrics[] {
    return this.systemHistory;
  }

  generateKPIMetrics(): KPIMetrics {
    const uptime = 99.5 + Math.random() * 0.4;
    return {
      uptime: Math.min(99.99, uptime),
      responseTime: 120 + Math.random() * 80,
      activeConnections: 1500 + Math.floor(Math.random() * 500),
      errorRate: Math.random() * 2,
      throughput: 850 + Math.floor(Math.random() * 300),
    };
  }

  generateServiceHealth(): ServiceHealth[] {
    const services = [
      'API Gateway',
      'Database',
      'Cache Redis',
      'Load Balancer',
      'Auth Service',
      'Notification Service',
    ];

    return services.map(name => ({
      name,
      status: Math.random() > 0.9 ? 'warning' : 'healthy' as const,
      uptime: 99 + Math.random() * 0.9,
      responseTime: 50 + Math.random() * 100,
      lastCheck: new Date(),
    }));
  }

  generateAlert(): Alert | null {
    if (Math.random() > 0.95) {
      const types: Array<'info' | 'warning' | 'error'> = ['info', 'warning', 'error'];
      const messages = [
        'CPU usage spike detected',
        'Memory utilization above threshold',
        'Network latency increased',
        'Disk space low warning',
        'Service response time degraded',
      ];

      return {
        id: `alert-${++this.alertCounter}`,
        type: types[Math.floor(Math.random() * types.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
        timestamp: new Date(),
        resolved: false,
      };
    }
    return null;
  }
}