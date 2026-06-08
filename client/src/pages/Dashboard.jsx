import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get('/auth/me');
        setUser(res.data.user);
      } catch (_err) {
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b9cc4' }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) return null

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid #263050', background: '#0f1628' }}>
        <h1 style={{ color: '#4f8ef7', fontSize: '22px', fontWeight: '800' }}>DevSync</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={user.avatarUrl} alt={user.username} style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
          <span style={{ color: '#8b9cc4', fontSize: '14px' }}>{user.username}</span>
        </div>
      </div>
      <div style={{ padding: '48px 32px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '8px' }}>Welcome, {user.displayName} 👋</h2>
        <p style={{ color: '#8b9cc4' }}>Your review rooms will appear here.</p>
      </div>
    </div>
  );
}

export default Dashboard;