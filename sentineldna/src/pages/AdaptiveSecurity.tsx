import React from 'react';
import { 
  Lock, 
  CheckCircle2, 
  MessageSquare, 
  Fingerprint, 
  Snowflake, 
  ShieldX,
  Settings2
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import './AdaptiveSecurity.css';

const policies = [
  {
    range: '> 90',
    name: 'Frictionless',
    action: 'Approve',
    desc: 'Transaction approved silently. Zero user friction.',
    icon: CheckCircle2,
    color: '#10b981',
    status: 'trusted'
  },
  {
    range: '70 - 90',
    name: 'Step-up Auth',
    action: 'OTP Required',
    desc: 'Send SMS or Email One-Time Password before proceeding.',
    icon: MessageSquare,
    color: '#f59e0b',
    status: 'warning'
  },
  {
    range: '50 - 70',
    name: 'High Assurance',
    action: 'Biometric Auth',
    desc: 'Require FaceID or TouchID verification via mobile app.',
    icon: Fingerprint,
    color: '#f97316',
    status: 'suspicious'
  },
  {
    range: '30 - 50',
    name: 'Containment',
    action: 'Freeze Account',
    desc: 'Temporary freeze on outbound funds. Inbound allowed.',
    icon: Snowflake,
    color: '#ef4444',
    status: 'critical'
  },
  {
    range: '< 30',
    name: 'Lockdown',
    action: 'Block & Alert SOC',
    desc: 'Immediate block. Session terminated. High-priority SOC alert generated.',
    icon: ShieldX,
    color: '#ef4444',
    status: 'critical'
  }
];

export default function AdaptiveSecurity() {
  return (
    <div className="adaptive-security-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <Lock className="text-cyan" /> 
            Adaptive Security Policies
          </h2>
          <p className="text-muted mt-2">Dynamic friction applied based on real-time Digital Trust Score.</p>
        </div>
        <Button variant="primary" className="gap-2"><Settings2 size={16} /> Configure Thresholds</Button>
      </header>

      <div className="policy-container mt-6">
        <div className="trust-meter-legend">
          <div className="flex justify-between w-full mb-2">
            <span className="text-status-critical font-bold">0</span>
            <span className="text-status-trusted font-bold">100</span>
          </div>
          <div className="trust-meter-bar">
            <div className="meter-segment" style={{ width: '30%', backgroundColor: '#ef4444' }}></div>
            <div className="meter-segment" style={{ width: '20%', backgroundColor: '#f97316' }}></div>
            <div className="meter-segment" style={{ width: '20%', backgroundColor: '#f59e0b' }}></div>
            <div className="meter-segment" style={{ width: '20%', backgroundColor: '#10b981' }}></div>
            <div className="meter-segment" style={{ width: '10%', backgroundColor: '#00e676' }}></div>
          </div>
        </div>

        <div className="policies-grid mt-8">
          {policies.map((policy, i) => (
            <Card key={i} className="policy-card" style={{ borderLeftColor: policy.color }}>
              <div className="policy-score-badge" style={{ backgroundColor: `${policy.color}20`, color: policy.color }}>
                Trust Score {policy.range}
              </div>
              
              <div className="policy-content mt-4">
                <div className="policy-icon" style={{ color: policy.color }}>
                  <policy.icon size={32} />
                </div>
                <div className="policy-details">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="policy-name">{policy.name}</h3>
                      <p className="text-muted text-sm mt-1">{policy.desc}</p>
                    </div>
                    <Badge variant={policy.status as any}>{policy.action}</Badge>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
