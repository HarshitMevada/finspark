import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Cpu, 
  Bell, 
  Code, 
  Users, 
  FileText 
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import './Settings.css';

const tabs = [
  { id: 'policies', label: 'Security Policies', icon: ShieldCheck },
  { id: 'ai', label: 'AI Configuration', icon: Cpu },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Integrations', icon: Code },
  { id: 'roles', label: 'Role Management', icon: Users },
  { id: 'audit', label: 'Audit Logs', icon: FileText },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('policies');

  return (
    <div className="settings-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <SettingsIcon className="text-cyan" /> 
            Platform Settings
          </h2>
          <p className="text-muted mt-2">Configure SentinelDNA global parameters.</p>
        </div>
        <Button variant="primary">Save Changes</Button>
      </header>

      <div className="settings-layout">
        {/* Sidebar Nav */}
        <Card className="settings-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </Card>

        {/* Content Area */}
        <Card className="settings-content">
          {activeTab === 'policies' && (
            <div className="tab-pane">
              <h3 className="pane-title">Global Security Policies</h3>
              
              <div className="setting-group">
                <div className="setting-header">
                  <h4>Strict Geofencing</h4>
                  <p className="text-muted text-sm">Automatically block logins from high-risk OFAC sanctioned countries.</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="setting-group">
                <div className="setting-header">
                  <h4>Require MFA for all Admins</h4>
                  <p className="text-muted text-sm">Enforce FIDO2 or WebAuthn for any user with the 'Administrator' role.</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="setting-group">
                <div className="setting-header">
                  <h4>Session Timeout</h4>
                  <p className="text-muted text-sm">Inactivity period before requiring re-authentication.</p>
                </div>
                <select className="form-select">
                  <option>15 Minutes</option>
                  <option>30 Minutes</option>
                  <option>1 Hour</option>
                  <option>4 Hours</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="tab-pane">
              <h3 className="pane-title">AI Engine Configuration</h3>
              
              <div className="setting-group">
                <div className="setting-header">
                  <h4>Aggressiveness Threshold</h4>
                  <p className="text-muted text-sm">Determines the sensitivity of anomaly detection algorithms.</p>
                </div>
                <div className="w-64">
                  <input type="range" className="form-range" min="0" max="100" defaultValue="75" />
                  <div className="flex justify-between text-xs text-muted mt-2">
                    <span>Permissive</span>
                    <span>Aggressive</span>
                  </div>
                </div>
              </div>

              <div className="setting-group">
                <div className="setting-header">
                  <h4>Continuous Learning</h4>
                  <p className="text-muted text-sm">Allow behavioral models to adapt to new baselines automatically.</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
              
              <div className="setting-group">
                <div className="setting-header">
                  <h4>Investigation Copilot LLM</h4>
                  <p className="text-muted text-sm">Select the foundational model for report generation.</p>
                </div>
                <select className="form-select">
                  <option>GPT-4 (OpenAI)</option>
                  <option>Claude 3 (Anthropic)</option>
                  <option>Gemini Pro (Google)</option>
                  <option>Local Hosted Model</option>
                </select>
              </div>
            </div>
          )}

          {activeTab !== 'policies' && activeTab !== 'ai' && (
            <div className="tab-pane flex items-center justify-center text-muted">
              <p>Settings for {tabs.find(t => t.id === activeTab)?.label} will appear here.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
