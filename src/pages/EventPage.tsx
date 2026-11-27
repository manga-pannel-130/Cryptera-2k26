import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEvent, registerForEvent } from '../api';
import { useAuth } from '../contexts/AuthContext';

type Event = {
  _id: string;
  title: string;
  description: string;
  date: string;
  timeline: string[];
  participants: string[];
  price: number;
};

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const auth = useAuth();

  useEffect(() => {
    if (!id) return;
    getEvent(id)
      .then((res) => setEvent(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleRegister = async () => {
    if (!id) return;
    try {
      await registerForEvent(id, auth.token || undefined);
      setMessage('Registered successfully');
    } catch (err: any) {
      setMessage(err?.response?.data?.message || 'Registration failed');
    }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)' }}>
      <div style={{ fontSize: '1.5rem', color: '#64ffda' }}>Loading event details...</div>
    </div>
  );
  
  if (!event) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#ffffff', marginBottom: '1rem' }}>Event Not Found</h2>
        <a href="/" style={{ color: '#64ffda', textDecoration: 'none' }}>Go back to events</a>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)', padding: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', marginTop: '5rem' }}>
        <a href="/" style={{ color: '#64ffda', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block', fontSize: '0.9rem' }}>← Back to Events</a>
        <div style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(20px)', padding: '3rem', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#ffffff', marginBottom: '1rem', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{event.title}</h1>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b8c5d6', fontSize: '1rem' }}>
              <i className="fas fa-calendar" style={{ color: '#64ffda' }}></i>
              {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b8c5d6', fontSize: '1rem' }}>
              <i className="fas fa-clock" style={{ color: '#64ffda' }}></i>
              {new Date(event.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
          <p style={{ color: '#b8c5d6', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>{event.description}</p>
          {event.timeline && event.timeline.length > 0 && (
            <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#64ffda', marginBottom: '1rem' }}>Event Timeline</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {event.timeline.map((t, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#b8c5d6' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', boxShadow: '0 0 10px rgba(79, 172, 254, 0.6)' }}></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '2rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem', color: '#b8c5d6' }}>Event Price</span>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>₹{(event.price / 100).toFixed(2)}</div>
            </div>
            <div>
              {auth.token ? (
                <button
                  onClick={handleRegister}
                  style={{
                    padding: '1rem 2rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '50px',
                    fontWeight: '600',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Register Now
                </button>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: '#b8c5d6', marginBottom: '1rem' }}>Login to register for this event</p>
                  <a href="/login" style={{ display: 'inline-block', padding: '0.75rem 1.5rem', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: '#000000', textDecoration: 'none', borderRadius: '50px', fontWeight: '600' }}>Login Now</a>
                </div>
              )}
            </div>
          </div>
          {message && <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(100, 255, 218, 0.15)', border: '1px solid #64ffda', borderRadius: '8px', color: '#64ffda', fontSize: '0.95rem' }}>{message}</div>}
        </div>
      </div>
    </div>
  );
}
