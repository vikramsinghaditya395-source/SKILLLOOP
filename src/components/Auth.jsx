import React, { useState } from 'react';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate authentication
    onLogin();
  };

  return (
    <div className="auth-container" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', paddingBottom: '50px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: 'var(--accent-color)' }}>SkillLoop</h1>
        <p style={{ opacity: 0.7 }}>Learn something new every day.</p>
      </div>

      <div className="glass-panel" style={{ padding: '30px', borderRadius: '20px' }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {!isLogin && (
            <div className="profile-field" style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px', opacity: 0.8 }}><User size={16} /> Full Name</label>
              <input type="text" required placeholder="Alex Learner" className="profile-input" style={{ padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: 'inherit' }} />
            </div>
          )}

          <div className="profile-field" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px', opacity: 0.8 }}><Mail size={16} /> Email Address</label>
            <input type="email" required placeholder="alex@example.com" className="profile-input" style={{ padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: 'inherit' }} />
          </div>

          <div className="profile-field" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px', opacity: 0.8 }}><Lock size={16} /> Password</label>
            <input type="password" required placeholder="••••••••" className="profile-input" style={{ padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: 'inherit' }} />
          </div>

          <button type="submit" className="finish-btn" style={{ marginTop: '10px' }}>
            {isLogin ? 'Sign In' : 'Sign Up'} <ArrowRight size={18} style={{ display: 'inline', verticalAlign: 'text-bottom' }}/>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ background: 'none', border: 'none', color: 'var(--accent-color)', fontWeight: 'bold', cursor: 'pointer', padding: 0 }}
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
