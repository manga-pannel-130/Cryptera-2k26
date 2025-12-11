import { useEffect, useState } from 'react';
import { setupAnimationObserver, smoothScroll, handleNavbarScroll } from '../utils/animations';
import { validateRegistrationForm, validateContactForm } from '../utils/validation';
import { registerUser, submitContact, getEvents } from '../api';
import SafeSpline from '../components/SafeSpline';
import GlassySphere from '../components/GlassySphere';
import EventCard from '../components/EventCard';

export default function Home() {
  const [menuActive, setMenuActive] = useState(false);
  const [category, setCategory] = useState('all');
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const [regMessage, setRegMessage] = useState<string | null>(null);
  const [regError, setRegError] = useState<string | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactMessage, setContactMessage] = useState<string | null>(null);
  const [events, setEvents] = useState<any[]>([]);

  // Countdown target: Feb 15, 2026 10:00:00
  useEffect(() => {
    const target = new Date('2026-02-15T10:00:00');
    const tick = () => {
      const now = new Date();
      const diff = Math.max(0, target.getTime() - now.getTime());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setCountdown({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    // Load events from API
    const loadEvents = async () => {
      try {
        const res = await getEvents();
        setEvents(res.data || []);
      } catch (err) {
        console.error('Failed to load events', err);
      }
    };
    loadEvents();
    try {
      // Setup animation observer for fade-in effects on scroll
      const observer = setupAnimationObserver();
      
      // Setup smooth scroll for anchor links (uses event delegation, no cleanup needed)
      smoothScroll();
      
      // Setup navbar scroll effects
      handleNavbarScroll();
      
      return () => {
        if (observer) {
          observer.disconnect();
        }
      };
    } catch (error) {
      console.error('Failed to setup animations:', error);
    }
  }, []);

  const submitRegistration = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRegError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: Record<string, string> = {};
    fd.forEach((v, k) => (payload[k] = String(v)));
    
    // Validate registration form
    const validation = validateRegistrationForm(payload);
    if (!validation.valid) {
      setRegError(validation.error || 'Validation failed');
      return;
    }
    
    try {
      const response = await registerUser({
        name: payload.name,
        email: payload.email,
        password: payload.college, // Note: using college field as placeholder (adjust as needed)
      });
      setRegMessage(`Registration successful! Welcome, ${response.data.name}`);
      setRegError(null);
      form.reset();
      // Optionally store token
      localStorage.setItem('token', response.data.token);
    } catch (error: any) {
      setRegError(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  const submitContactForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: Record<string, string> = {};
    fd.forEach((v, k) => (payload[k] = String(v)));
    
    // Validate contact form
    const validation = validateContactForm(payload);
    if (!validation.valid) {
      setContactError(validation.error || 'Validation failed');
      return;
    }
    
    try {
      await submitContact({
        name: payload.name,
        email: payload.email,
        message: payload.message,
      });
      setContactMessage('Message sent successfully! We will get back to you soon.');
      setContactError(null);
      form.reset();
    } catch (error: any) {
      setContactError(error.response?.data?.message || 'Failed to send message. Please try again.');
    }
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-container container">
          <div className="nav-logo">
            <h2>CRYPTERA 2K26</h2>
          </div>
          <ul className={`nav-menu ${menuActive ? 'active' : ''}`}>
            <li><a href="#home" className="nav-link">Home</a></li>
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#events" className="nav-link">Events</a></li>
            <li><a href="#events" onClick={(e) => { e.preventDefault(); setCategory('workshops'); document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' }); }} className="nav-link">Workshops</a></li>
            <li><a href="#gallery" className="nav-link">Gallery</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
            <li><a href="#register" className="nav-link register-btn">Register</a></li>
          </ul>
          <div className={`hamburger ${menuActive ? 'active' : ''}`} onClick={() => setMenuActive(!menuActive)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-bg" aria-hidden>
          <GlassySphere />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">CRYPTERA 2K26</h1>
          <p className="hero-tagline">Unravel the Future of Innovation</p>
          <div className="countdown" id="countdown">
            <div className="time-unit">
              <span id="days">{countdown.days}</span>
              <label>Days</label>
            </div>
            <div className="time-unit">
              <span id="hours">{countdown.hours}</span>
              <label>Hours</label>
            </div>
            <div className="time-unit">
              <span id="minutes">{countdown.minutes}</span>
              <label>Minutes</label>
            </div>
            <div className="time-unit">
              <span id="seconds">{countdown.seconds}</span>
              <label>Seconds</label>
            </div>
          </div>
          <div className="hero-buttons">
            <a href="#register" className="btn primary">Register Now</a>
            <a href="#events" className="btn secondary">Explore Events</a>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Cryptera 2K26</h2>
          <div className="about-content">
            <div className="about-text">
              <p>Cryptera 2K26 is an exciting and dynamic national-level technical symposium organized by the Department of Computer Science and Engineering at Coimbatore Institute of Technology. This premier event serves as a platform for tech enthusiasts, innovators, and students from across the country to showcase their knowledge, skills, and creativity in the rapidly evolving fields of computer science and engineering.</p>
              <div className="highlights">
                <h3>Event Highlights</h3>
                <ul>
                  <li>National-level technical symposium</li>
                  <li>40+ technical and non-technical events</li>
                  <li>Flagship events including Hackathon and PC Building</li>
                  <li>Comprehensive workshops on latest technologies</li>
                  <li>Industry experts as judges and speakers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="events">
        <div className="container">
          <h2 className="section-title">Events</h2>
          <div className="event-categories">
            <div className="category-tabs">
              <button className={`tab-btn ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>All Events</button>
              <button className={`tab-btn ${category === 'technical' ? 'active' : ''}`} onClick={() => setCategory('technical')}>Technical Events</button>
              <button className={`tab-btn ${category === 'non-technical' ? 'active' : ''}`} onClick={() => setCategory('non-technical')}>Non-Technical Events</button>
              <button className={`tab-btn ${category === 'flagship' ? 'active' : ''}`} onClick={() => setCategory('flagship')}>Flagship Events</button>
              <button className={`tab-btn ${category === 'workshops' ? 'active' : ''}`} onClick={() => setCategory('workshops')}>Workshops</button>
            </div>

            {/* Render event grids dynamically from API */}
            <div className={`event-grid ${category === 'all' ? '' : 'hidden'}`} id="all">
              {events.map((ev) => (
                <EventCard
                  key={ev._id}
                  id={ev._id}
                  title={ev.title}
                  description={ev.description}
                  date={new Date(ev.date).toLocaleDateString()}
                  time={ev.time || ''}
                />
              ))}
            </div>

            <div className={`event-grid ${category === 'technical' ? '' : 'hidden'}`} id="technical">
              {events.filter(e => e.category === 'technical').map(ev => (
                <EventCard key={ev._id} id={ev._id} title={ev.title} description={ev.description} date={new Date(ev.date).toLocaleDateString()} time={ev.time || ''} />
              ))}
            </div>

            <div className={`event-grid ${category === 'non-technical' ? '' : 'hidden'}`} id="non-technical">
              {events.filter(e => e.category === 'non-technical').map(ev => (
                <EventCard key={ev._id} id={ev._id} title={ev.title} description={ev.description} date={new Date(ev.date).toLocaleDateString()} time={ev.time || ''} />
              ))}
            </div>

            <div className={`event-grid ${category === 'flagship' ? '' : 'hidden'}`} id="flagship">
              {events.filter(e => e.category === 'flagship').map(ev => (
                <EventCard key={ev._id} id={ev._id} title={ev.title} description={ev.description} date={new Date(ev.date).toLocaleDateString()} time={ev.time || ''} />
              ))}
            </div>

            <div className={`event-grid ${category === 'workshops' ? '' : 'hidden'}`} id="workshops">
              {events.filter(e => e.category === 'workshops').map(ev => (
                <EventCard key={ev._id} id={ev._id} title={ev.title} description={ev.description} date={new Date(ev.date).toLocaleDateString()} time={ev.time || ''} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="register" className="register">
        <div className="container">
          <h2 className="section-title">Register Now</h2>
          <form className="register-form" id="registerForm" onSubmit={submitRegistration}>
            <div className="form-group">
              <input type="text" id="name" name="name" placeholder="Full Name" required />
            </div>
            <div className="form-group">
              <input type="email" id="email" name="email" placeholder="Email Address" required />
            </div>
            <div className="form-group">
              <input type="text" id="college" name="college" placeholder="College Name" required />
            </div>
            <div className="form-group">
              <select id="event" name="event" required>
                <option value="">Select Event</option>
                <optgroup label="Technical Events">
                  <option value="cryptera-coding">Cryptera Coding Contest</option>
                  <option value="0xdebug">0xdebug</option>
                  <option value="css-battle">CSS Battle</option>
                </optgroup>
              </select>
            </div>
            <div className="form-group">
              <input type="tel" id="phone" name="phone" placeholder="Phone Number" required />
            </div>
            <button type="submit" className="btn primary">Submit Registration</button>
            {regError && <div className="mt-4 text-red-400">{regError}</div>}
            {regMessage && <div className="mt-4 text-green-400">{regMessage}</div>}
          </form>
        </div>
      </section>

      <section id="gallery" className="gallery">
        <div className="container">
          <h2 className="section-title">Gallery</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <div className="placeholder-img">
                <i className="fas fa-image"></i>
                <p>Hackathon 2024</p>
              </div>
            </div>
            <div className="gallery-item">
              <div className="placeholder-img">
                <i className="fas fa-image"></i>
                <p>Award Ceremony</p>
              </div>
            </div>
            <div className="gallery-item">
              <div className="placeholder-img">
                <i className="fas fa-image"></i>
                <p>Workshop Session</p>
              </div>
            </div>
            <div className="gallery-item">
              <div className="placeholder-img">
                <i className="fas fa-image"></i>
                <p>Team Presentations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Contact Us</h2>
          <div className="contact-content">
            <div className="contact-form">
              <form id="contactForm" onSubmit={submitContactForm}>
                <div className="form-group">
                  <input type="text" name="name" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <textarea name="message" placeholder="Your Message" rows={5} required></textarea>
                </div>
                <button type="submit" className="btn primary">Send Message</button>
                {contactError && <div className="mt-4 text-red-400">{contactError}</div>}
                {contactMessage && <div className="mt-4 text-green-400">{contactMessage}</div>}
              </form>
            </div>
            <div className="contact-info">
              <div className="social-links">
                <a href="#"><i className="fab fa-facebook"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-linkedin"></i></a>
              </div>
              <div className="venue-map">
                <div className="map-placeholder">
                  <i className="fas fa-map-marker-alt"></i>
                  <p>Coimbatore Institute of Technology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Cryptera 2K26. All rights reserved. | Department of Computer Science and Engineering, Coimbatore Institute of Technology</p>
        </div>
      </footer>
    </div>
  );
}
