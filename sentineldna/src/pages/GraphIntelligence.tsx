import React from 'react';
import { 
  Network, 
  Search, 
  Filter, 
  User, 
  Smartphone, 
  MapPin, 
  Mail, 
  CreditCard 
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import './GraphIntelligence.css';

// Pre-calculated positions for a mock network graph
const nodes = [
  { id: 1, type: 'user', label: 'Michael Chen', x: 50, y: 50, color: '#ef4444', icon: User },
  { id: 2, type: 'device', label: 'MacBook Pro', x: 30, y: 30, color: '#00e5ff', icon: Smartphone },
  { id: 3, type: 'ip', label: '185.12.X.X (RU)', x: 20, y: 70, color: '#ef4444', icon: MapPin },
  { id: 4, type: 'email', label: 'm.chen@...', x: 70, y: 20, color: '#00e676', icon: Mail },
  { id: 5, type: 'wallet', label: 'Wallet-892', x: 80, y: 50, color: '#f59e0b', icon: CreditCard },
  { id: 6, type: 'user', label: 'Fraud Ring B-82', x: 20, y: 90, color: '#ef4444', icon: Network },
  { id: 7, type: 'ip', label: '185.12.Y.Y (RU)', x: 40, y: 85, color: '#ef4444', icon: MapPin },
  { id: 8, type: 'device', label: 'Unknown Android', x: 60, y: 80, color: '#f59e0b', icon: Smartphone },
];

const edges = [
  { source: 1, target: 2 },
  { source: 1, target: 3 },
  { source: 1, target: 4 },
  { source: 1, target: 5 },
  { source: 3, target: 6 },
  { source: 6, target: 7 },
  { source: 7, target: 8 },
  { source: 1, target: 8 },
];

export default function GraphIntelligence() {
  return (
    <div className="graph-page">
      <header className="page-header">
        <div>
          <h2 className="flex items-center gap-3">
            <Network className="text-cyan" /> 
            Graph Intelligence
          </h2>
          <p className="text-muted mt-2">Discover hidden relationships and coordinated fraud rings.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" className="gap-2"><Filter size={16} /> Filters</Button>
          <div className="search-bar graph-search">
            <Search className="search-icon" size={16} />
            <input type="text" placeholder="Search node..." className="search-input" />
          </div>
        </div>
      </header>

      <div className="graph-layout">
        {/* Left Sidebar - Node Details */}
        <Card className="graph-sidebar">
          <h3 className="border-b border-glass pb-4 mb-4">Selected Node</h3>
          
          <div className="node-detail-header">
            <div className="node-icon-large" style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
              <User size={32} />
            </div>
            <div>
              <h4 className="text-lg">Michael Chen</h4>
              <Badge variant="critical">Compromised User</Badge>
            </div>
          </div>

          <div className="node-stats mt-6">
            <div className="stat-row">
              <span className="text-muted">Degree Centrality</span>
              <span className="font-bold">14</span>
            </div>
            <div className="stat-row">
              <span className="text-muted">Risk Score</span>
              <span className="font-bold text-status-critical">92/100</span>
            </div>
            <div className="stat-row">
              <span className="text-muted">Direct Links</span>
              <span className="font-bold">5 Nodes</span>
            </div>
          </div>

          <h4 className="mt-6 mb-3 text-sm text-muted uppercase tracking-wider">Connected Entities</h4>
          <div className="connected-list">
            <div className="connected-item text-status-critical">
              <MapPin size={16} /> <span>185.12.X.X (Shared IP)</span>
            </div>
            <div className="connected-item text-status-warning">
              <Smartphone size={16} /> <span>Unknown Android</span>
            </div>
            <div className="connected-item">
              <CreditCard size={16} /> <span>Wallet-892</span>
            </div>
          </div>

          <Button variant="primary" className="w-full mt-auto">Expand Subgraph</Button>
        </Card>

        {/* Right Canvas - The Graph */}
        <Card className="graph-canvas">
          <svg className="edges-layer" width="100%" height="100%">
            {edges.map((edge, i) => {
              const sourceNode = nodes.find(n => n.id === edge.source);
              const targetNode = nodes.find(n => n.id === edge.target);
              if (!sourceNode || !targetNode) return null;
              
              const isMaliciousPath = sourceNode.color === '#ef4444' && targetNode.color === '#ef4444';
              
              return (
                <line 
                  key={i}
                  x1={`${sourceNode.x}%`} 
                  y1={`${sourceNode.y}%`} 
                  x2={`${targetNode.x}%`} 
                  y2={`${targetNode.y}%`} 
                  stroke={isMaliciousPath ? 'rgba(239, 68, 68, 0.6)' : 'rgba(148, 163, 184, 0.2)'}
                  strokeWidth={isMaliciousPath ? 3 : 1}
                  strokeDasharray={isMaliciousPath ? "5,5" : "none"}
                />
              );
            })}
          </svg>

          {nodes.map((node) => (
            <div 
              key={node.id} 
              className="graph-node"
              style={{ 
                left: `${node.x}%`, 
                top: `${node.y}%`,
                borderColor: node.color,
                boxShadow: `0 0 15px ${node.color}40`
              }}
            >
              <node.icon size={20} color={node.color} />
              <div className="node-label">{node.label}</div>
            </div>
          ))}

          {/* Map Overlay Controls */}
          <div className="canvas-controls">
            <div className="legend">
              <div className="legend-item"><span className="legend-dot" style={{ background: '#ef4444' }}></span> High Risk</div>
              <div className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }}></span> Warning</div>
              <div className="legend-item"><span className="legend-dot" style={{ background: '#00e5ff' }}></span> Safe</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
