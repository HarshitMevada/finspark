import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  ShieldAlert, 
  LayoutDashboard, 
  Activity, 
  Users, 
  Cpu, 
  Search, 
  GitBranch, 
  Network, 
  Radio, 
  Lock, 
  BarChart3, 
  Settings 
} from 'lucide-react';
import { cn } from '../../lib/utils';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/trust-engine', icon: Activity, label: 'Trust Engine' },
  { path: '/users', icon: Users, label: 'Users' },
  { path: '/ai-center', icon: Cpu, label: 'AI Agents' },
  { path: '/graph', icon: Network, label: 'Graph Intelligence' },
  { path: '/investigation', icon: Search, label: 'Investigation' },
  { path: '/timeline', icon: GitBranch, label: 'Timeline' },
  { path: '/telemetry', icon: Radio, label: 'Telemetry' },
  { path: '/adaptive-security', icon: Lock, label: 'Policies' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <ShieldAlert className="brand-icon animate-glow" size={32} />
        <div className="brand-text">
          <h1 className="brand-name">SentinelDNA</h1>
          <span className="brand-tagline">Predict Trust. Prevent Fraud.</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn('nav-item', isActive && 'active')}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
