import React from 'react';
import { motion } from 'framer-motion';
import { 
  Fingerprint, 
  Activity, 
  Radio, 
  CreditCard, 
  ShieldAlert, 
  Network,
  Cpu,
  ArrowDown,
  Lock
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import './TrustEngine.css';

const inputs = [
  { id: 'identity', label: 'Identity', icon: Fingerprint, color: '#00e5ff', value: 'High Confidence' },
  { id: 'behavior', label: 'Behavioral Biometrics', icon: Activity, color: '#00e676', value: 'Baseline Match' },
  { id: 'cyber', label: 'Cyber Telemetry', icon: Radio, color: '#f59e0b', value: 'VPN Detected' },
  { id: 'tx', label: 'Transactions', icon: CreditCard, color: '#00e5ff', value: 'Normal Pattern' },
  { id: 'threat', label: 'Threat Intelligence', icon: ShieldAlert, color: '#00e676', value: 'Clear' },
  { id: 'graph', label: 'Relationship Graph', icon: Network, color: '#00e5ff', value: 'No Fraud Rings' },
];

export default function TrustEngine() {
  return (
    <div className="trust-engine">
      <header className="page-header">
        <div>
          <h2>Digital Trust Engine</h2>
          <p className="text-muted">Real-time computation of trust based on multidimensional telemetry.</p>
        </div>
      </header>

      <div className="engine-flow">
        {/* Step 1: Inputs */}
        <div className="flow-step inputs-grid">
          {inputs.map((input, index) => (
            <motion.div 
              key={input.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="input-node">
                <div className="input-icon-wrapper" style={{ color: input.color }}>
                  <input.icon size={24} />
                </div>
                <div className="input-details">
                  <span className="input-label">{input.label}</span>
                  <span className="input-value text-xs text-muted">{input.value}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Step 2: Engine Processor */}
        <motion.div 
          className="flow-arrows"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="converge-lines"></div>
          <ArrowDown className="text-cyan animate-pulse" size={32} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="engine-core-wrapper"
        >
          <Card className="engine-core" glow="cyan">
            <Cpu size={48} className="text-cyan animate-glow" />
            <h3>AI Correlation Engine</h3>
            <p className="text-sm text-muted">Processing 1.2M events/sec</p>
          </Card>
        </motion.div>

        {/* Step 3: Output */}
        <motion.div 
          className="flow-arrows"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <ArrowDown className="text-cyan animate-pulse" size={32} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="output-wrapper"
        >
          <Card className="output-score">
            <div className="score-circle">
              <span className="score-value">82</span>
              <span className="score-max">/100</span>
            </div>
            <div className="score-details">
              <h4>Digital Trust Score</h4>
              <Badge variant="trusted" className="mt-2">High Trust</Badge>
            </div>
          </Card>
        </motion.div>

        {/* Step 4: Action */}
        <motion.div 
          className="flow-arrows"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          <ArrowDown className="text-cyan animate-pulse" size={32} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="action-wrapper"
        >
          <Card className="action-node">
            <Lock size={24} className="text-emerald" />
            <div className="action-details">
              <h4>Adaptive Security Policy</h4>
              <p className="text-sm text-muted">Action: Approve Transaction (No friction)</p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
