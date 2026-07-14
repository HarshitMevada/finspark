import React from 'react';
import { Bell, Search, UserCircle } from 'lucide-react';
import { Badge } from '../ui/Badge';
import './TopNav.css';

export function TopNav() {
  return (
    <header className="topnav glass-panel">
      <div className="search-bar">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search IPs, Users, Transaction IDs..." 
          className="search-input"
        />
      </div>
      
      <div className="topnav-actions">
        <div className="status-indicator">
          <div className="pulse-dot"></div>
          <span className="text-sm text-muted">System Normal</span>
        </div>
        
        <button className="icon-btn relative">
          <Bell size={20} />
          <span className="alert-badge">3</span>
        </button>
        
        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">Sarah Connor</span>
            <Badge variant="trusted">Admin</Badge>
          </div>
          <UserCircle size={32} className="text-muted" />
        </div>
      </div>
    </header>
  );
}
