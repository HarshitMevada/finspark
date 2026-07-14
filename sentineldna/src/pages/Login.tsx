import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Fingerprint, KeyRound, Mail, ArrowRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="cyber-grid"></div>
      
      <Card className="login-card" glow="cyan">
        <div className="login-header">
          <ShieldAlert className="brand-icon animate-glow" size={48} />
          <h1 className="brand-name text-2xl mt-4">SentinelDNA</h1>
          <p className="brand-tagline">Predict Trust. Prevent Fraud.</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <Mail className="input-icon" size={20} />
            <input 
              type="email" 
              placeholder="Corporate Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <KeyRound className="input-icon" size={20} />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <Button type="submit" className="w-full justify-between" size="lg">
            <span>Secure Login</span>
            <ArrowRight size={20} />
          </Button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <div className="alt-login">
          <Button variant="secondary" className="w-full justify-center gap-2">
            <Fingerprint size={20} />
            <span>Biometric Auth</span>
          </Button>
          <Button variant="ghost" className="w-full text-sm mt-2">
            SSO Login
          </Button>
        </div>
      </Card>
    </div>
  );
}
