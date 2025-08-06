# MetaHuman Analytics Dashboard

A comprehensive real-time system monitoring dashboard built with React, TypeScript, and Tailwind CSS. This project demonstrates enterprise-grade monitoring capabilities similar to Grafana and InfluxDB implementations.

## 🚀 Features

### Real-time Monitoring
- **Live System Metrics**: CPU, Memory, Disk, and Network usage with real-time updates
- **KPI Dashboard**: System uptime, response times, active connections, error rates, and throughput
- **Service Health Monitoring**: Track multiple services with status indicators and response times
- **Alert System**: Real-time alerts with categorization (Info, Warning, Error) and dismissal functionality

### Data Visualization
- **Interactive Charts**: Real-time line charts with gradient fills and smooth animations
- **Performance Analytics**: Historical data tracking with 50-point rolling windows
- **Status Indicators**: Color-coded system health with trend analysis
- **Responsive Design**: Optimized for desktop, tablet, and mobile monitoring workflows

### Professional UI/UX
- **Dark Theme**: Professional monitoring interface with neon accent colors
- **Live Updates**: 2-second refresh intervals with smooth data transitions
- **Grid Layout**: Organized dashboard sections for optimal information hierarchy
- **Hover Effects**: Interactive elements with scale transformations and color transitions

## 🛠️ Technologies Used

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom gradients and animations
- **Icons**: Lucide React for consistent iconography
- **Data Generation**: Custom mock data generators for realistic metrics
- **State Management**: React hooks for real-time data updates

## 📊 Dashboard Components

### KPI Cards
- System Uptime percentage with trend indicators
- Response time monitoring with threshold alerts
- Active connections counter
- Error rate tracking with status color coding
- Throughput metrics in requests per second

### Metrics Charts
- **CPU Usage**: Real-time processor utilization with 0-100% scale
- **Memory Usage**: RAM consumption tracking with gradient visualization
- **Disk Usage**: Storage utilization monitoring
- **Network Usage**: Bandwidth utilization with dynamic scaling

### Service Health Panel
- Individual service status monitoring (API Gateway, Database, Cache, etc.)
- Uptime percentage for each service
- Response time tracking per service
- Last check timestamps

### Alert Management
- Real-time alert generation based on system thresholds
- Alert categorization (Info, Warning, Error)
- Dismissible notifications with timestamp tracking
- "No alerts" state with success messaging

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/metahuman-analytics-dashboard.git
cd metahuman-analytics-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── AlertPanel.tsx   # Alert management component
│   ├── Header.tsx       # Dashboard header with branding
│   ├── KPICard.tsx      # Key performance indicator cards
│   ├── MetricsChart.tsx # Real-time chart visualizations
│   └── ServiceStatus.tsx# Service health monitoring
├── types/               # TypeScript type definitions
│   └── metrics.ts       # System metrics interfaces
├── utils/               # Utility functions
│   └── dataGenerator.ts # Mock data generation logic
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🎨 Design System

### Color Palette
- **Primary**: `#00D9FF` (Cyan) - System indicators and primary actions
- **Secondary**: `#FF6B35` (Orange) - Warning states and secondary metrics
- **Success**: `#39FF14` (Neon Green) - Healthy states and positive trends
- **Error**: `#FF1744` (Red) - Critical alerts and error states
- **Background**: Gradient from `gray-900` to `gray-800`

### Typography
- **Headers**: Bold weights for metric values and section titles
- **Body**: Medium weights for labels and descriptions
- **Captions**: Light weights for timestamps and secondary information

### Spacing System
- **Grid**: 8px base unit with consistent spacing throughout
- **Cards**: 24px padding with 6px border radius
- **Gaps**: 24px between major sections, 12px between related elements

## 🔄 Data Flow

1. **DataGenerator**: Singleton class that generates realistic system metrics
2. **Real-time Updates**: 2-second intervals update all dashboard components
3. **State Management**: React useState hooks manage component state
4. **Alert Generation**: Probabilistic alert creation based on system thresholds
5. **History Tracking**: Rolling 50-point history for chart visualizations

## 📈 Performance Monitoring Simulation

The dashboard simulates realistic enterprise monitoring scenarios:

- **System Load Patterns**: Sinusoidal base patterns with random variations
- **Service Dependencies**: Interdependent service health calculations
- **Alert Thresholds**: Configurable thresholds for different alert types
- **Historical Trends**: Time-series data for trend analysis

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Netlify
The project includes Netlify deployment configuration. Connect your repository to Netlify for automatic deployments.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Grafana's monitoring interface design patterns
- InfluxDB time-series data concepts for metrics generation
- Modern dashboard design principles from leading monitoring platforms
- React and TypeScript communities for excellent tooling and documentation

## 📞 Support

For support, questions, or feature requests, please open an issue on GitHub or contact the development team.

---

**MetaHuman Analytics Dashboard** - Professional system monitoring made simple and beautiful.