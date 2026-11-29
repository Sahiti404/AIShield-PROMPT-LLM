import { useState } from 'react';
import { Shield, LogIn } from 'lucide-react';

export default function Login({ onLoginComplete }) {
  const [loginInput, setLoginInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loginInput.trim()) return;
    // Pass the typed nickname up to the parent application state controller
    onLoginComplete(loginInput.trim());
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ backgroundColor: '#1e293b', padding: '40px', borderRadius: '12px', border: '1px solid #334155', maxWidth: '400px', width: '100%', textAlign: 'center', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)' }}>
        <Shield color="#38bdf8" size={48} style={{ margin: '0 auto 16px auto' }} />
        <h2 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 'bold' }}>Gateway Portal Login</h2>
        <p style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 24px 0' }}>Enter an authorized alias identity to access the terminal.</p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input
            type="text"
            value={loginInput}
            onChange={(e) => setLoginInput(e.target.value)}
            placeholder="Enter your Username..."
            required
            style={{ padding: '14px', borderRadius: '6px', border: '1px solid #475569', backgroundColor: '#0f172a', color: '#f8fafc', fontSize: '16px', outline: 'none' }}
          />
          <button type="submit" style={{ padding: '14px', borderRadius: '6px', border: 'none', backgroundColor: '#0284c7', color: '#ffffff', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <LogIn size={18} /> Authenticate Session
          </button>
        </form>
      </div>
    </div>
  );
}