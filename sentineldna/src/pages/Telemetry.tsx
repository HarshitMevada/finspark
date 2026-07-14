import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  TerminalSquare, 
  ShieldX, 
  GlobeLock, 
  MapPin, 
  Smartphone, 
  KeyRound,
  Filter
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import './Telemetry.css';

// Initial mock data
const initialEvents = [
  { id: 'EVT-001', type: 'VPN Login', user: 'USR-8829-X', ip: '185.12.X.X (RU)', device: 'Mac OS / Chrome', time: 'Just now', severity: 'critical', icon: GlobeLock },
  { id: 'EVT-002', type: 'Failed Login', user: 'admin@corp', ip: '45.33.Y.Y (CN)', device: 'Unknown', time: '12s ago', severity: 'warning', icon: ShieldX },
  { id: 'EVT-003', type: 'API Call', user: 'ServiceAcct_2', ip: '10.0.1.4 (Internal)', device: 'Server', time: '45s ago', severity: 'info', icon: TerminalSquare },
  { id: 'EVT-004', type: 'Device Change', user: 'USR-1102-M', ip: '72.14.Z.Z (US)', device: 'iOS / Safari', time: '1m ago', severity: 'warning', icon: Smartphone },
  { id: 'EVT-005', type: 'Impossible Travel', user: 'USR-5541-P', ip: 'Multiple', device: 'Mixed', time: '2m ago', severity: 'critical', icon: MapPin },
  { id: 'EVT-006', type: 'Password Reset', user: 'USR-9982-K', ip: '99.22.W.W (UK)', device: 'Windows / Edge', time: '3m ago', severity: 'info', icon: KeyRound },
  { id: 'EVT-007', type: 'Success Login', user: 'USR-2211-L', ip: '66.24.V.V (US)', device: 'iOS / App', time: '3m ago', severity: 'info', icon: TerminalSquare },
];

export default function Telemetry() {
  const [events, setEvents] = useState(initialEvents);

  // Simulate real-time event stream
  useEffect(() => {
    const interval = setInterval(() => {
      const types = ['API Call', 'Failed Login', 'Success Login'];
      const users = ['USR-9999-A', 'ServiceAcct_5', 'USR-1234-B'];
      const ips = ['10.0.2.5', '192.168.1.100', '45.66.77.88'];
      
      const newEvent = {
        id: `EVT-${Math.floor(Math.random() * 1000)}`,
        type: types[Math.floor(Math.random() * types.length)],
        user: users[Math.floor(Math.random() * users.length)],
        ip: ips[Math.floor(Math.random() * ips.length)],
        device: 'Unknown',
        time: 'Just now',
        severity: Math.random() > 0.8 ? 'warning' : 'info',
        icon: TerminalSquare
      };

      setEvents(prev => [newEvent, ...prev].slice(0, 50));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="telemetry-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <Radio className="text-cyan animate-pulse" /> 
            Live Cybersecurity Telemetry
          </h2>
          <p className="text-muted mt-2">Real-time ingestion of 1.2M events/sec.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" className="gap-2"><Filter size={16} /> Filters</Button>
          <div className="status-indicator">
            <div className="pulse-dot"></div>
            <span className="text-sm">Stream Active</span>
          </div>
        </div>
      </header>

      <div className="telemetry-grid">
        {/* Left Column - Live Stream */}
        <Card className="event-stream-card">
          <div className="event-stream-header">
            <h3>Raw Event Stream</h3>
            <Badge variant="neutral">{events.length} Events</Badge>
          </div>
          
          <div className="event-table-container">
            <table className="event-table">
              <thead>
                <tr>
                  <th>Event ID</th>
                  <th>Type</th>
                  <th>User / Entity</th>
                  <th>Source IP</th>
                  <th>Device</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {events.map((evt, i) => (
                  <tr key={`${evt.id}-${i}`} className={`event-row severity-${evt.severity}`}>
                    <td className="font-mono text-xs">{evt.id}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <evt.icon size={14} className={evt.severity === 'critical' ? 'text-status-critical' : evt.severity === 'warning' ? 'text-status-warning' : 'text-cyan'} />
                        <span>{evt.type}</span>
                      </div>
                    </td>
                    <td>{evt.user}</td>
                    <td className="font-mono text-xs">{evt.ip}</td>
                    <td>{evt.device}</td>
                    <td className="text-muted">{evt.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Right Column - Anomaly Detection Log */}
        <Card className="anomaly-log-card">
          <div className="anomaly-log-header">
            <h3 className="flex items-center gap-2">
              <ShieldX className="text-status-critical" />
              Critical Anomalies (Last 1h)
            </h3>
          </div>
          
          <div className="anomaly-list mt-4">
            <div className="anomaly-item">
              <div className="anomaly-time">10:28 AM</div>
              <div className="anomaly-content">
                <Badge variant="critical" className="mb-2">Impossible Travel</Badge>
                <p className="text-sm">User USR-5541-P logged in from New York (US) and London (UK) within 45 minutes.</p>
              </div>
            </div>

            <div className="anomaly-item">
              <div className="anomaly-time">09:45 AM</div>
              <div className="anomaly-content">
                <Badge variant="critical" className="mb-2">Malware Signature</Badge>
                <p className="text-sm">BlackLotus bootkit signature detected in API payload from internal subnet 10.0.5.X.</p>
              </div>
            </div>

            <div className="anomaly-item">
              <div className="anomaly-time">08:12 AM</div>
              <div className="anomaly-content">
                <Badge variant="critical" className="mb-2">Credential Stuffing</Badge>
                <p className="text-sm">4,500 failed login attempts across 300 accounts originating from AS-1299 block.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
