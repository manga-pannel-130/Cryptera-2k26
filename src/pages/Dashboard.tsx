import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../api';

export default function Dashboard() {
  const { token, userEmail } = useAuth();
  const [user, setUser] = useState<any>(null);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      try {
        const res = await api.get('/users/me', { headers: { Authorization: `Bearer ${token}` } });
        setUser(res.data.user);
        setRegistrations(res.data.registrations || []);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      }
    };
    load();
  }, [token]);

  if (!token) {
    return (
      <div className="container" style={{ padding: '2rem' }}>
        <h2>Please log in to view your dashboard</h2>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h2>Your Dashboard</h2>
      {error && <div style={{ color: 'var(--text-accent)' }}>{error}</div>}
      {user && (
        <div>
          <h3>Profile</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Admin:</strong> {user.isAdmin ? 'Yes' : 'No'}</p>
        </div>
      )}

      <div style={{ marginTop: '1.5rem' }}>
        <h3>Your Registrations</h3>
        {registrations.length === 0 && <p>You have not registered for any events yet.</p>}
        <ul>
          {registrations.map((r) => (
            <li key={r._id} style={{ marginBottom: '0.75rem' }}>
              <strong>{r.title}</strong> — {new Date(r.date).toLocaleDateString()} {r.time ? `| ${r.time}` : ''} {r.price ? `| ₹${(r.price/100).toFixed(2)}` : ''}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
