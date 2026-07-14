import React from 'react';
import { 
  MailWarning, 
  KeyRound, 
  MonitorSmartphone, 
  Globe, 
  Activity, 
  LockKeyhole, 
  UserPlus, 
  Banknote, 
  ShieldX,
  GitBranch
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import './FraudTimeline.css';

const timelineEvents = [
  {
    time: 'T-14 Days',
    title: 'Targeted Phishing Email',
    desc: 'Employee receives highly targeted spear-phishing email disguised as IT support.',
    icon: MailWarning,
    color: '#94a3b8',
    status: 'neutral'
  },
  {
    time: 'T-13 Days',
    title: 'Credential Theft',
    desc: 'Credentials entered into spoofed portal. Session token stolen.',
    icon: KeyRound,
    color: '#f59e0b',
    status: 'warning'
  },
  {
    time: 'T-0 mins',
    title: 'New Device Login',
    desc: 'Attacker logs in using stolen session token from unrecognized fingerprint.',
    icon: MonitorSmartphone,
    color: '#f97316',
    status: 'suspicious'
  },
  {
    time: 'T+2 mins',
    title: 'VPN / Proxy Detected',
    desc: 'Connection routed through known residential proxy network.',
    icon: Globe,
    color: '#f97316',
    status: 'suspicious'
  },
  {
    time: 'T+5 mins',
    title: 'Behavioral Anomaly',
    desc: 'Navigation speed and mouse movements deviate 88% from user baseline.',
    icon: Activity,
    color: '#ef4444',
    status: 'critical'
  },
  {
    time: 'T+8 mins',
    title: 'Password Reset Attempt',
    desc: 'Attacker attempts to change password to lock out legitimate user.',
    icon: LockKeyhole,
    color: '#ef4444',
    status: 'critical'
  },
  {
    time: 'T+12 mins',
    title: 'Beneficiary Added',
    desc: 'New external bank account added to trusted beneficiaries list.',
    icon: UserPlus,
    color: '#ef4444',
    status: 'critical'
  },
  {
    time: 'T+15 mins',
    title: 'Large Transfer Attempt ($50,000)',
    desc: 'Wire transfer initiated to newly added beneficiary.',
    icon: Banknote,
    color: '#ef4444',
    status: 'critical'
  },
  {
    time: 'T+15.5 mins',
    title: 'Action: Transaction Blocked',
    desc: 'SentinelDNA intercepts and blocks transaction. Account frozen.',
    icon: ShieldX,
    color: '#10b981',
    status: 'trusted'
  }
];

export default function FraudTimeline() {
  return (
    <div className="timeline-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <GitBranch className="text-cyan" /> 
            Attack Progression Timeline
          </h2>
          <p className="text-muted mt-2">Visual analysis of the kill chain for Incident INC-8922.</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="critical" className="text-sm">Status: Contained</Badge>
          <Badge variant="trusted" className="text-sm">Loss Prevented: $50,000</Badge>
        </div>
      </header>

      <div className="timeline-container">
        <div className="vertical-timeline">
          {timelineEvents.map((event, index) => (
            <div key={index} className={`v-timeline-item ${event.status}`}>
              <div className="v-timeline-time">{event.time}</div>
              
              <div className="v-timeline-marker">
                <div className="v-timeline-dot" style={{ borderColor: event.color, color: event.color }}>
                  <event.icon size={16} />
                </div>
                {index < timelineEvents.length - 1 && <div className="v-timeline-line"></div>}
              </div>
              
              <Card className="v-timeline-content">
                <h3 className="event-title" style={{ color: event.color }}>{event.title}</h3>
                <p className="event-desc text-muted">{event.desc}</p>
                
                {event.status === 'critical' && (
                  <div className="mt-4 flex gap-2">
                    <Badge variant="critical">Trust Score Drop</Badge>
                  </div>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
