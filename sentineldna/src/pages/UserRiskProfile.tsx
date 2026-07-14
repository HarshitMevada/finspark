import React from 'react';
import { 
  User, 
  MapPin, 
  Smartphone, 
  ShieldAlert, 
  Activity, 
  CreditCard,
  Network
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import './UserRiskProfile.css';

const trustHistory = [
  { day: 'Mon', score: 95 },
  { day: 'Tue', score: 94 },
  { day: 'Wed', score: 92 },
  { day: 'Thu', score: 95 },
  { day: 'Fri', score: 88 },
  { day: 'Sat', score: 45 }, // Anomalous drop
  { day: 'Sun', score: 28 }, // Current
];

export default function UserRiskProfile() {
  return (
    <div className="user-profile-page">
      <header className="page-header">
        <div className="flex items-center gap-4">
          <div className="user-avatar-large">
            <User size={40} className="text-muted" />
          </div>
          <div>
            <h2>Michael Chen</h2>
            <p className="text-muted text-sm">ID: USR-8829-X • Joined Oct 2023</p>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary">View Full Logs</Button>
          <Button variant="danger">Freeze Account</Button>
        </div>
      </header>

      <div className="profile-grid">
        {/* Left Column: Core Risk Metrics */}
        <div className="profile-col-left">
          <Card className="risk-score-card" glow="none">
            <div className="risk-header">
              <h3>Current Trust Score</h3>
              <Badge variant="critical">High Risk</Badge>
            </div>
            <div className="score-display critical">
              <span className="big-score">28</span>
              <span className="max-score">/100</span>
            </div>
            
            <div className="recommendation-box mt-6">
              <h4 className="text-status-critical flex items-center gap-2">
                <ShieldAlert size={18} /> Current Recommendation
              </h4>
              <p className="text-sm mt-2">Freeze Transaction. Require Biometric Verification. Notify SOC.</p>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-4">Historical Trust Trend</h3>
            <div className="h-[200px]" style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trustHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', borderRadius: '8px' }}
                  />
                  <Line type="monotone" dataKey="score" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-4">Relationship Intelligence</h3>
            <div className="mock-graph-container">
              <Network className="text-cyan mb-2" size={32} />
              <p className="text-sm text-center">Connected to 2 known compromised devices and 1 suspicious IP address.</p>
              <Button variant="ghost" className="mt-4 text-cyan w-full text-sm">Expand Graph</Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Detailed Telemetry */}
        <div className="profile-col-right">
          <Card className="p-6">
            <h3 className="mb-4 border-b border-glass pb-2">Telemetry & Context</h3>
            
            <div className="telemetry-grid">
              <div className="telemetry-item">
                <div className="telemetry-icon"><MapPin size={20} /></div>
                <div>
                  <div className="text-sm text-muted">Location</div>
                  <div className="font-medium">St. Petersburg, RU <Badge variant="critical" className="ml-2">Anomalous</Badge></div>
                </div>
              </div>
              
              <div className="telemetry-item">
                <div className="telemetry-icon"><Smartphone size={20} /></div>
                <div>
                  <div className="text-sm text-muted">Device</div>
                  <div className="font-medium">Unknown Android <span className="text-status-warning text-sm ml-2">(New)</span></div>
                </div>
              </div>

              <div className="telemetry-item">
                <div className="telemetry-icon"><Activity size={20} /></div>
                <div>
                  <div className="text-sm text-muted">Behavioral Match</div>
                  <div className="font-medium text-status-critical">12% Confidence</div>
                </div>
              </div>

              <div className="telemetry-item">
                <div className="telemetry-icon"><CreditCard size={20} /></div>
                <div>
                  <div className="text-sm text-muted">Transaction Velocity</div>
                  <div className="font-medium text-status-warning">3x Normal Rate</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 mt-6">
            <h3 className="mb-4">Risk Timeline</h3>
            <div className="timeline-list">
              <div className="timeline-item critical">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-time">Today, 10:42 AM</div>
                  <div className="timeline-title">Large Transfer Attempt</div>
                  <div className="timeline-desc text-muted text-sm">$15,000 transfer to new beneficiary initiated. Blocked by Adaptive Security.</div>
                </div>
              </div>
              
              <div className="timeline-item warning">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-time">Today, 10:35 AM</div>
                  <div className="timeline-title">New Beneficiary Added</div>
                  <div className="timeline-desc text-muted text-sm">Added 'Global Trading Corp' to trusted list.</div>
                </div>
              </div>

              <div className="timeline-item warning">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-time">Today, 10:30 AM</div>
                  <div className="timeline-title">Behavioral Anomaly</div>
                  <div className="timeline-desc text-muted text-sm">Typing cadence and mouse movements do not match baseline.</div>
                </div>
              </div>

              <div className="timeline-item critical">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-time">Today, 10:28 AM</div>
                  <div className="timeline-title">New Device Login via VPN</div>
                  <div className="timeline-desc text-muted text-sm">Login from unknown device. IP localized to RU VPN exit node.</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
