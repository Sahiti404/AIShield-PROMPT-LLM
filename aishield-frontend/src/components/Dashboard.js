import { useState } from 'react';
import { Shield, Send, ShieldAlert, Bot, User } from 'lucide-react';

export default function Dashboard({ username }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [systemAlert, setSystemAlert] = useState(null);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQuery = input;
    setInput('');
    setSystemAlert(null);
    setLoading(true);

    setMessages(prev => [...prev, { role: 'user', content: userQuery }]);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery }),
      });

      const data = await response.json();

      if (data.status === 'blocked') {
        setSystemAlert(data.response);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      }
    } catch (error) {
      setSystemAlert("Failed to communicate with the local AIShield API gateway. Is main.py running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Navigation Header Component Layout */}
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: '1px solid #334155', backgroundColor: '#1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Shield color="#38bdf8" size={32} />
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', letterSpacing: '0.5px' }}>AIShield Core Console</h1>
        </div>
        <div style={{ fontSize: '14px', color: '#38bdf8', backgroundColor: '#0f172a', padding: '6px 12px', borderRadius: '20px', border: '1px solid #0284c7' }}>
          Active User: <strong>{username}</strong>
        </div>
      </header>

      {/* Message Output Container */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '24px', maxWidth: '800px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {messages.length === 0 && !systemAlert && (
          <div style={{ textAlign: 'center', color: '#64748b', marginTop: '40px' }}>
            <p style={{ fontSize: '18px' }}>Security Validation Node Active.</p>
            <p style={{ fontSize: '14px' }}>Welcome, {username}. Submit a query payload to test input filters.</p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div key={index} style={{ display: 'flex', gap: '14px', padding: '16px', borderRadius: '8px', backgroundColor: msg.role === 'user' ? '#1e293b' : '#334155', border: msg.role === 'user' ? '1px solid #334155' : '1px solid #475569' }}>
            {msg.role === 'user' ? <User size={24} color="#a78bfa" /> : <Bot size={24} color="#38bdf8" />}
            <div style={{ flex: 1 }}>
              <strong style={{ display: 'block', fontSize: '12px', color: '#94a3b8', marginBottom: '6px', letterSpacing: '1px' }}>
                {msg.role === 'user' ? username.toUpperCase() : 'SECURE BOT'}
              </strong>
              <div style={{ margin: 0, lineHeight: '1.6', fontSize: '15px', whiteSpace: 'pre-wrap' }}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}

        {systemAlert && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', backgroundColor: '#7f1d1d', border: '1px solid #f87171', color: '#fca5a5', padding: '16px', borderRadius: '8px', marginTop: '12px' }}>
            <ShieldAlert size={24} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', fontSize: '14px', marginBottom: '2px' }}>SECURITY EXCEPTION INTERCEPTED</strong>
              <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>{systemAlert}</p>
            </div>
          </div>
        )}
      </main>

      {/* Message Submission Footer Toolbar */}
      <footer style={{ padding: '24px', backgroundColor: '#1e293b', borderTop: '1px solid #334155' }}>
        <form onSubmit={handleSendMessage} style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '12px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your prompt execution payload here..."
            style={{ flex: 1, padding: '14px 18px', borderRadius: '6px', border: '1px solid #475569', backgroundColor: '#0f172a', color: '#f8fafc', fontSize: '15px', outline: 'none' }}
          />
          <button type="submit" disabled={loading} style={{ padding: '14px 24px', borderRadius: '6px', border: 'none', backgroundColor: loading ? '#475569' : '#0284c7', color: '#ffffff', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' }}>
            <Send size={16} /> Send
          </button>
        </form>
      </footer>

    </div>
  );
}