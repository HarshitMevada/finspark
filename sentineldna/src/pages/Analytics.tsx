import React from 'react';
import { 
  BarChart3, 
  Download, 
  Calendar 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line,
  PieChart, Pie, Cell
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import './Analytics.css';

const fraudTrends = [
  { month: 'Jan', ato: 120, phishing: 300, botnet: 450 },
  { month: 'Feb', ato: 150, phishing: 280, botnet: 500 },
  { month: 'Mar', ato: 110, phishing: 400, botnet: 400 },
  { month: 'Apr', ato: 90, phishing: 350, botnet: 600 },
  { month: 'May', ato: 200, phishing: 420, botnet: 300 },
  { month: 'Jun', ato: 140, phishing: 380, botnet: 550 },
];

const trustDistribution = [
  { name: '> 90', value: 65, color: '#10b981' },
  { name: '70-90', value: 20, color: '#f59e0b' },
  { name: '50-70', value: 10, color: '#f97316' },
  { name: '< 50', value: 5, color: '#ef4444' },
];

const accuracyData = [
  { week: 'W1', accuracy: 98.2, fp: 1.8 },
  { week: 'W2', accuracy: 98.5, fp: 1.5 },
  { week: 'W3', accuracy: 99.1, fp: 0.9 },
  { week: 'W4', accuracy: 99.4, fp: 0.6 },
];

export default function Analytics() {
  return (
    <div className="analytics-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <BarChart3 className="text-cyan" /> 
            Security Analytics
          </h2>
          <p className="text-muted mt-2">Historical trends, system efficacy, and KPI reporting.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" className="gap-2"><Calendar size={16} /> Last 30 Days</Button>
          <Button variant="primary" className="gap-2"><Download size={16} /> Export CSV</Button>
        </div>
      </header>

      <div className="analytics-grid mt-6">
        {/* Top Row */}
        <Card className="chart-card span-2">
          <div className="chart-header">
            <h3>Fraud Trends by Attack Type</h3>
          </div>
          <div className="chart-body">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fraudTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', borderRadius: '8px' }}
                />
                <Bar dataKey="botnet" stackId="a" fill="#3a506b" />
                <Bar dataKey="phishing" stackId="a" fill="#00e5ff" />
                <Bar dataKey="ato" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="chart-card">
          <div className="chart-header">
            <h3>Trust Score Distribution</h3>
          </div>
          <div className="chart-body flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trustDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {trustDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="pie-legend">
            {trustDistribution.map((item, i) => (
              <div key={i} className="legend-item text-xs">
                <span className="legend-color" style={{ backgroundColor: item.color }}></span>
                {item.name}: {item.value}%
              </div>
            ))}
          </div>
        </Card>

        {/* Bottom Row */}
        <Card className="chart-card">
          <div className="chart-header">
            <h3>Detection Accuracy vs False Positives</h3>
          </div>
          <div className="chart-body">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={accuracyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis yAxisId="left" stroke="#10b981" domain={[95, 100]} />
                <YAxis yAxisId="right" orientation="right" stroke="#ef4444" domain={[0, 5]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', borderRadius: '8px' }}
                />
                <Line yAxisId="left" type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} name="Accuracy %" />
                <Line yAxisId="right" type="monotone" dataKey="fp" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} name="False Positives %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="kpi-grid">
          <div className="kpi-box">
            <div className="kpi-label">Account Takeovers Prevented</div>
            <div className="kpi-value text-status-critical">4,291</div>
            <div className="kpi-subtext text-emerald">↑ 12% Month over Month</div>
          </div>
          <div className="kpi-box">
            <div className="kpi-label">Fraud Rings Dismantled</div>
            <div className="kpi-value text-cyan">8</div>
            <div className="kpi-subtext text-muted">Last 30 Days</div>
          </div>
          <div className="kpi-box">
            <div className="kpi-label">Analyst Productivity Gain</div>
            <div className="kpi-value text-status-trusted">3.5x</div>
            <div className="kpi-subtext text-muted">Reduction in manual reviews</div>
          </div>
          <div className="kpi-box">
            <div className="kpi-label">Total Loss Prevented</div>
            <div className="kpi-value text-status-trusted">$12.4M</div>
            <div className="kpi-subtext text-emerald">↑ $2.1M Month over Month</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
