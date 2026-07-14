import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  ShieldX, 
  Activity, 
  Users, 
  Ban 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import './Dashboard.css';

const trustScoreData = [
  { time: '00:00', score: 92 },
  { time: '04:00', score: 90 },
  { time: '08:00', score: 85 },
  { time: '12:00', score: 88 },
  { time: '16:00', score: 78 },
  { time: '20:00', score: 82 },
  { time: '24:00', score: 85 },
];

const attackData = [
  { type: 'Phishing', count: 420 },
  { type: 'ATO', count: 210 },
  { type: 'Botnet', count: 850 },
  { type: 'Malware', count: 150 },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <h2>Executive Dashboard</h2>
          <p className="text-muted">Real-time threat landscape and digital trust metrics.</p>
        </div>
        <div className="system-health">
          <Badge variant="trusted">System Protected</Badge>
        </div>
      </header>

      {/* Top Stats Row */}
      <div className="stats-grid">
        <Card className="stat-card" glow="cyan">
          <div className="stat-header">
            <span className="stat-title">Global Trust Score</span>
            <Activity className="text-cyan" size={24} />
          </div>
          <div className="stat-value text-cyan">85/100</div>
          <div className="stat-footer">
            <span className="text-emerald text-sm">↑ 2.4%</span>
            <span className="text-muted text-sm ml-2">vs yesterday</span>
          </div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Active Threats</span>
            <AlertTriangle className="text-status-warning" size={24} />
          </div>
          <div className="stat-value text-status-warning">142</div>
          <div className="stat-footer">
            <span className="text-status-critical text-sm">↑ 12%</span>
            <span className="text-muted text-sm ml-2">vs yesterday</span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Blocked Transactions</span>
            <Ban className="text-status-critical" size={24} />
          </div>
          <div className="stat-value text-status-critical">4,201</div>
          <div className="stat-footer">
            <span className="text-emerald text-sm">-$1.2M Saved</span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Active Users</span>
            <Users className="text-muted" size={24} />
          </div>
          <div className="stat-value">128.4K</div>
          <div className="stat-footer">
            <span className="text-emerald text-sm">Normal Baseline</span>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="charts-grid mt-6">
        <Card className="chart-card">
          <h3 className="chart-title">Trust Score Trend (24h)</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trustScoreData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', borderRadius: '8px' }}
                  itemStyle={{ color: '#00e5ff' }}
                />
                <Area type="monotone" dataKey="score" stroke="#00e5ff" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="chart-card">
          <h3 className="chart-title">Attack Vectors</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attackData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="type" type="category" stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#3a506b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="bottom-grid mt-6">
        <Card className="alert-list-card">
          <h3 className="chart-title">Recent High-Risk Alerts</h3>
          <div className="alert-list">
            {[1, 2, 3].map((i) => (
              <div key={i} className="alert-item">
                <div className="alert-icon critical">
                  <ShieldX size={20} />
                </div>
                <div className="alert-content">
                  <div className="alert-header">
                    <h4>Account Takeover Attempt</h4>
                    <span className="text-xs text-muted">2 mins ago</span>
                  </div>
                  <p className="text-sm text-muted">User ID: usr_8923 • VPN + New Device detected. Trust Score dropped to 28.</p>
                </div>
                <div className="alert-actions">
                  <Badge variant="critical">Blocked</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="ai-decisions-card">
          <h3 className="chart-title">Latest AI Decisions</h3>
          <div className="decision-list">
            <div className="decision-item">
              <div className="decision-indicator approve"></div>
              <span>Approved transfer $2,400 (Trust: 95)</span>
            </div>
            <div className="decision-item">
              <div className="decision-indicator challenge"></div>
              <span>Stepped up auth: Biometric (Trust: 68)</span>
            </div>
            <div className="decision-item">
              <div className="decision-indicator block"></div>
              <span>Froze account - Identity mismatch (Trust: 12)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
