import React from 'react';
import { 
  Cpu, 
  Fingerprint, 
  Activity, 
  CreditCard, 
  Radio, 
  Network, 
  Search, 
  Scale 
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import './AiCenter.css';

const agents = [
  {
    id: 'identity',
    name: 'Identity Agent',
    icon: Fingerprint,
    status: 'active',
    confidence: 98,
    analysis: 'Processing 450 logins/sec. Cross-referencing device fingerprints and geolocation.',
    decision: 'Challenged 12 anomalous identities in last 5m.',
    color: '#00e5ff'
  },
  {
    id: 'behavior',
    name: 'Behavioral Agent',
    icon: Activity,
    status: 'active',
    confidence: 92,
    analysis: 'Continuous monitoring of typing biometrics, mouse dynamics, and navigation patterns.',
    decision: 'Detected 3 bot-like patterns. Trust degraded.',
    color: '#00e676'
  },
  {
    id: 'transaction',
    name: 'Transaction Agent',
    icon: CreditCard,
    status: 'active',
    confidence: 96,
    analysis: 'Evaluating transaction velocity and beneficiary history against global models.',
    decision: 'Blocked $45k transfer due to velocity anomaly.',
    color: '#00e5ff'
  },
  {
    id: 'cyber',
    name: 'Cyber Telemetry Agent',
    icon: Radio,
    status: 'warning',
    confidence: 85,
    analysis: 'Analyzing network payloads and VPN exit nodes. Detected new malware signature.',
    decision: 'Flagged 24 sessions from known malicious IPs.',
    color: '#f59e0b'
  },
  {
    id: 'graph',
    name: 'Graph Intelligence Agent',
    icon: Network,
    status: 'active',
    confidence: 94,
    analysis: 'Traversing 2B node relationship graph to identify hidden fraud rings.',
    decision: 'Linked 5 new accounts to known fraud ring B-82.',
    color: '#00e5ff'
  },
  {
    id: 'investigation',
    name: 'Investigation Copilot',
    icon: Search,
    status: 'idle',
    confidence: null,
    analysis: 'Ready to generate natural language incident reports and summaries.',
    decision: 'Waiting for analyst prompt.',
    color: '#94a3b8'
  },
];

export default function AiCenter() {
  return (
    <div className="ai-center-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <Cpu className="text-cyan animate-pulse" /> 
            Multi-Agent AI Center
          </h2>
          <p className="text-muted mt-2">Monitor the autonomous specialized AI models securing the platform.</p>
        </div>
        
        <Card className="master-decision-card" glow="cyan">
          <div className="flex items-center gap-3">
            <Scale className="text-cyan" />
            <div>
              <div className="text-sm font-bold text-cyan">Master Decision Agent</div>
              <div className="text-xs text-muted">Correlating all agent outputs</div>
            </div>
          </div>
          <Badge variant="trusted" className="ml-4">Optimal Operation</Badge>
        </Card>
      </header>

      <div className="agents-grid">
        {agents.map((agent) => (
          <Card key={agent.id} className="agent-card">
            <div className="agent-header">
              <div className="flex items-center gap-3">
                <div className="agent-icon-box" style={{ color: agent.color }}>
                  <agent.icon size={24} />
                </div>
                <h3 className="agent-name">{agent.name}</h3>
              </div>
              <Badge variant={agent.status === 'active' ? 'trusted' : agent.status === 'warning' ? 'warning' : 'neutral'}>
                {agent.status.toUpperCase()}
              </Badge>
            </div>

            <div className="agent-metrics mt-4">
              <div className="metric">
                <span className="metric-label">Confidence</span>
                <div className="confidence-bar-container">
                  <div 
                    className="confidence-bar" 
                    style={{ 
                      width: `${agent.confidence || 0}%`,
                      backgroundColor: agent.color
                    }}
                  ></div>
                </div>
                <span className="metric-value">{agent.confidence ? `${agent.confidence}%` : 'N/A'}</span>
              </div>
            </div>

            <div className="agent-details mt-4">
              <div className="detail-section">
                <span className="detail-label">Current Analysis</span>
                <p className="detail-text">{agent.analysis}</p>
              </div>
              <div className="detail-section mt-3">
                <span className="detail-label">Latest Action/Decision</span>
                <p className="detail-text text-cyan">{agent.decision}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
