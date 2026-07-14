import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TrustEngine from './pages/TrustEngine';
import UserRiskProfile from './pages/UserRiskProfile';
import AiCenter from './pages/AiCenter';
import InvestigationCopilot from './pages/InvestigationCopilot';
import FraudTimeline from './pages/FraudTimeline';
import GraphIntelligence from './pages/GraphIntelligence';
import Telemetry from './pages/Telemetry';
import AdaptiveSecurity from './pages/AdaptiveSecurity';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="trust-engine" element={<TrustEngine />} />
          <Route path="users" element={<UserRiskProfile />} />
          <Route path="ai-center" element={<AiCenter />} />
          <Route path="investigation" element={<InvestigationCopilot />} />
          <Route path="timeline" element={<FraudTimeline />} />
          <Route path="graph" element={<GraphIntelligence />} />
          <Route path="telemetry" element={<Telemetry />} />
          <Route path="adaptive-security" element={<AdaptiveSecurity />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
