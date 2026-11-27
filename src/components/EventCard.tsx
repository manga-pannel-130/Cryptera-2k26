import { useState } from 'react';
import { registerForEvent } from '../api';

interface EventCardProps {
  id?: string;
  title: string;
  description: string;
  date: string;
  time: string;
}

export default function EventCard({ id, title, description, date, time }: EventCardProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleRegister = async () => {
    // For now, event IDs are placeholders. In production, these would be real MongoDB IDs
    if (!id) {
      setMessage({ text: 'Event ID not available', type: 'error' });
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      setMessage({ text: 'Please log in to register for events', type: 'error' });
      return;
    }

    setLoading(true);
    try {
      const response = await registerForEvent(id, token);
      setMessage({ text: 'Successfully registered for the event!', type: 'success' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error: any) {
      setMessage({
        text: error.response?.data?.message || 'Registration failed. Please try again.',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="event-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="event-details">
        <p><i className="fas fa-calendar"></i> {date}</p>
        <p><i className="fas fa-clock"></i> {time}</p>
      </div>
      <button
        className="btn primary"
        onClick={handleRegister}
        disabled={loading}
        style={{ opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {loading ? 'Registering...' : 'Register'}
      </button>
      {message && (
        <div
          className="event-message"
          style={{
            marginTop: '0.5rem',
            padding: '0.5rem',
            borderRadius: '6px',
            fontSize: '0.85rem',
            color: message.type === 'success' ? '#4ade80' : '#f87171',
            backgroundColor: message.type === 'success' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)',
          }}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
