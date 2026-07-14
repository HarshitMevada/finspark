import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  FileText, 
  AlertTriangle,
  Clock,
  ShieldCheck,
  Zap,
  Target
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import './InvestigationCopilot.css';

export default function InvestigationCopilot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello. I am the SentinelDNA Investigation Copilot. Which incident or user ID would you like me to analyze?',
      type: 'text'
    },
    {
      role: 'user',
      content: 'Analyze incident INC-8922 (Account Takeover Attempt on User USR-8829-X).',
      type: 'text'
    },
    {
      role: 'assistant',
      content: '',
      type: 'report'
    }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', content: input, type: 'text' }]);
    setInput('');
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Analyzing further context...', type: 'text' }]);
    }, 1000);
  };

  return (
    <div className="copilot-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <Bot className="text-cyan" /> 
            Investigation Copilot
          </h2>
          <p className="text-muted mt-2">Natural language security operations and automated reporting.</p>
        </div>
        <Button variant="secondary" className="gap-2">
          <FileText size={18} />
          View Saved Reports
        </Button>
      </header>

      <Card className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message-wrapper ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'assistant' ? <Bot size={24} className="text-cyan" /> : <div className="user-initial">SC</div>}
              </div>
              
              <div className="message-content">
                {msg.type === 'text' && (
                  <div className="text-bubble">{msg.content}</div>
                )}
                
                {msg.type === 'report' && (
                  <div className="report-bubble">
                    <div className="report-header">
                      <h3>Automated Investigation Report: INC-8922</h3>
                      <Badge variant="critical">High Confidence ATO</Badge>
                    </div>
                    
                    <div className="report-grid">
                      <div className="report-section">
                        <h4><Target size={16} /> Incident Summary</h4>
                        <p>At 10:28 AM, a highly anomalous login occurred for user USR-8829-X (Michael Chen). The login originated from a known malicious VPN exit node. Subsequent behavioral biometrics indicated a 12% match with the user's baseline. A $15,000 transfer to a new beneficiary was attempted and automatically blocked.</p>
                      </div>

                      <div className="report-section">
                        <h4><Clock size={16} /> Attack Timeline</h4>
                        <ul className="timeline-sm">
                          <li><strong>10:28 AM:</strong> Login via RU VPN (New Device)</li>
                          <li><strong>10:30 AM:</strong> Behavioral anomaly detected (Mouse velocity mismatch)</li>
                          <li><strong>10:35 AM:</strong> Beneficiary 'Global Trading Corp' added</li>
                          <li><strong>10:42 AM:</strong> $15,000 wire transfer initiated (Blocked)</li>
                        </ul>
                      </div>

                      <div className="report-section">
                        <h4><AlertTriangle size={16} /> Root Cause & Risk Factors</h4>
                        <ul className="bullet-list">
                          <li>Compromised credentials likely obtained from recent third-party breach.</li>
                          <li>Attacker utilized an anti-detect browser to mask device fingerprint.</li>
                          <li>Trust Score dropped from 95 to 28 within 14 minutes.</li>
                        </ul>
                      </div>

                      <div className="report-section">
                        <h4><Zap size={16} /> Evidence</h4>
                        <div className="code-block">
                          <code>
                            IP: 185.12.X.X (Exit Node)<br/>
                            User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)...<br/>
                            Typing Cadence: Mean Dwell 140ms (Baseline 85ms)<br/>
                            Beneficiary Account: BA-992-11 (Flagged by Graph Intel)
                          </code>
                        </div>
                      </div>
                    </div>

                    <div className="report-actions-panel">
                      <h4><ShieldCheck size={16} /> Recommended Actions</h4>
                      <div className="action-buttons">
                        <Button variant="danger" size="sm">Enforce Global Password Reset</Button>
                        <Button variant="secondary" size="sm">Isolate Affected Endpoints</Button>
                        <Button variant="primary" size="sm">Generate PDF Report</Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="chat-input-area">
          <form onSubmit={handleSend} className="chat-form">
            <input 
              type="text" 
              placeholder="Ask Copilot to analyze an IP, user, or transaction..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="chat-input"
            />
            <Button type="submit" variant="primary" className="send-btn">
              <Send size={20} />
            </Button>
          </form>
          <div className="chat-footer text-xs text-muted mt-2 text-center">
            AI Copilot can make mistakes. Verify critical actions before execution.
          </div>
        </div>
      </Card>
    </div>
  );
}
