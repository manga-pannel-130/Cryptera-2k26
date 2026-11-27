import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SafeSpline from '../components/SafeSpline';
import { submitContact } from '../api';
import { validateContactForm } from '../utils/validation';
import '../site.css';
import '../clone.css';

const reviews = [
  { college: 'PSG College of Technology', rating: 5, text: 'Cryptera 2025 was an incredible experience! The coding competitions were challenging and the workshops were very informative. Great organization and amazing prizes!' },
  { college: 'Anna University', rating: 5, text: 'One of the best tech symposiums I have attended. The PC building competition was thrilling and I learned so much from industry experts.' },
  { college: 'NIT Trichy', rating: 4, text: 'Fantastic event with diverse technical and non-technical competitions. The venue was well-organized and the coordinators were helpful throughout.' },
  { college: 'VIT Vellore', rating: 5, text: 'The programming contests were intense and the networking opportunities were invaluable. Can’t wait for next year!' },
  { college: 'Coimbatore Institute of Technology', rating: 5, text: 'The energy, competitions, and overall atmosphere were outstanding. Proud to be from CIT!' },
];
const workshops = [
  { title: 'Gen AI Workshop: From Prompts to Prototypes', image: '/images/speakers/siddarth.jpeg', speaker: 'Siddarth Kengadaran', role: 'Founder, Facilitron', date: 'Jan 30 · Friday', time: '10:00 AM – 12:00 PM', desc: 'Explore how generative AI can turn simple prompts into functional prototypes.' },
  { title: 'Explore Full Stack: The Ultimate Hands-on Workshop', image: '/images/speakers/kannimuthu.jpeg', speaker: 'Dr. S. Kannimuthu', role: 'Professor, Karpagam College of Engineering', date: 'Jan 30 · Friday', time: '2:00 PM – 4:00 PM', desc: 'Level up your web development with React, MongoDB, Express, and Node.js.' },
  { title: 'Emerging Cyber Threats: Attacks, Trends, and Defense Strategies', image: '/images/speakers/dinesh.jpeg', speaker: 'Dinesh Paranthagan', role: 'Founder & CEO, Hackup Technology', date: 'Jan 31 · Saturday', time: '10:00 AM – 12:00 PM', desc: 'Explore advanced cyberattacks, evolving threat patterns, and effective defense.' },
  { title: 'LLM and Agentic AI: Intelligent Models, Autonomy, and Future Innovations', image: '/images/speakers/udhaya.jpeg', speaker: 'Udhaya Kumar N', role: 'Founder & CEO, iedeo tech labs', date: 'Jan 31 · Saturday', time: '2:00 PM – 4:00 PM', desc: 'Discover how large language models and agentic AI enable autonomous decisions.' },
];
const sponsors = [
  { name: "Hawaii'n Delight", level: 'Co-Sponsor', image: '/images/sponsors/hawaii-delight.jpg' },
  { name: 'Malabar Gold & Diamonds', level: 'Associate Sponsor', image: '/images/sponsors/malabar.jpg' },
  { name: 'Oram Salt', level: 'Associate Sponsor', image: '/images/sponsors/oram-salt.png' },
  { name: 'Shree Engineers and Builders', level: 'Associate Sponsor', image: '/images/sponsors/shree.jpeg' },
  { name: 'Sriram Jewellers', level: 'Bronze Sponsor', image: '/images/sponsors/sriram.jpeg' },
];

export default function Home() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [sponsorImage, setSponsorImage] = useState<string | null>(null);
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const review = reviews[reviewIndex];

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.14 });
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    const header = document.querySelector('.cryptera-nav');
    const onScroll = () => header?.classList.toggle('nav-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    const timer = window.setInterval(() => setReviewIndex(index => (index + 1) % reviews.length), 6000);
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    const section = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!section) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.state]);

  const handleContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setContactMessage(''); setContactError('');
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const validation = validateContactForm(values);
    if (!validation.valid) { setContactError(validation.error || 'Please check the form fields.'); return; }
    try {
      await submitContact({ name: values.name, email: values.email, message: values.message });
      setContactMessage('Message sent. The Cryptera team will be in touch.'); form.reset();
    } catch (error: any) {
      setContactError(error.response?.data?.message || 'Could not send your message right now. Please try again.');
    }
  };

  return <div className="cryptera-site">
    <header className="cryptera-nav">
      <Link to="/" state={{ scrollTo: 'home' }} className="brand-lockup" aria-label="Cryptera home"><img src="/images/logo.png" alt="" /><span>CRYPTERA<br/><b>2K26</b></span></Link>
      <button className={`mobile-menu-toggle ${menuOpen ? 'open' : ''}`} aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><i/><i/><i/></button>
      <nav className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#hackathon" onClick={() => setMenuOpen(false)}>Hackathon</a><a href="#workshop" onClick={() => setMenuOpen(false)}>Workshop</a><a href="#sponsors" onClick={() => setMenuOpen(false)}>Sponsors</a><Link to="/events">Events</Link><Link to="/eventtimeline">Event Timeline</Link><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
      <Link className="nav-register" to="/register">Register <span>↗</span></Link>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="hero-space" aria-hidden="true"><div className="hero-grid"/><div className="hero-aura"/><div className="hero-orb"/><div className="hero-stars"/></div>
        <div className="spline-layer" aria-hidden="true"><SafeSpline sceneUrl="/scene.splinecode" className="spline-fill"/></div>
        <div className="hero-content">
          <span className="hero-kicker">COIMBATORE INSTITUTE OF TECHNOLOGY · JAN 30—31, 2026</span>
          <h1 className="hero-title"><span>CRYPTERA</span> <em>2K26</em></h1>
          <p className="hero-tagline">You know the technology, <strong>We shape the impact.</strong></p>
          <div className="countdown" aria-label="Event countdown complete">{[['00','DAYS'],['00','HOURS'],['00','MINUTES'],['00','SECONDS']].map(([number,label]) => <div className="time-unit" key={label}><span>{number}</span><label>{label}</label></div>)}</div>
          <div className="hero-buttons"><Link to="/register" className="btn primary">Register Now <span>↗</span></Link><Link to="/events" className="btn secondary">Explore Events <span>⌄</span></Link></div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </div>
        <div className="hero-side-note">NATIONAL LEVEL<br/>TECHNICAL SYMPOSIUM</div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="section-heading" data-reveal><span className="eyebrow">01 / ABOUT THE SYMPOSIUM</span><h2>About <em>Cryptera 2K26</em></h2><div className="heading-line"/></div>
        <div className="about-layout">
          <div className="about-copy" data-reveal><p>Cryptera 2K26 is a national-level technical symposium organized by the Department of Computer Science and Engineering at Coimbatore Institute of Technology. A meeting ground for tech enthusiasts, innovators, and students to showcase their knowledge, skills, and creativity in the fast-moving world of computer science.</p><p>Two days of ambitious ideas, hands-on learning, friendly competition, and conversations with the people shaping what comes next.</p><Link className="text-link" to="/events">Discover the events <span>↗</span></Link></div>
          <div className="about-photo" data-reveal><img src="/images/events/inauguration.png" alt="Students gathering for the Cryptera symposium inauguration"/><span className="photo-stamp">CIT · COIMBATORE<br/>EDITION 2K26</span></div>
        </div>
        <div className="stats-row" data-reveal><article><b className="counter">1,200<span>+</span></b><small>PARTICIPANTS LAST YEAR</small></article><article><b className="counter">₹2.5<span>L+</span></b><small>PRIZE POOL</small></article><article><b className="counter">40<span>+</span></b><small>EVENTS & WORKSHOPS</small></article><article><b className="counter">02</b><small>DAYS OF INNOVATION</small></article></div>
        <div className="highlights-band" data-reveal><span>THE CRYPTERA EXPERIENCE</span><p>National-level symposium <i/> Flagship Hackathon <i/> Expert-led workshops <i/> 40+ event experiences</p></div>
      </section>

      <section id="hackathon" className="hackathon-section section-pad">
        <div className="hackathon-visual" aria-hidden="true"><div className="road-grid"/><div className="road-light road-light-a"/><div className="road-light road-light-b"/><div className="road-label">BUILD<br/>THE<br/>FUTURE</div></div>
        <div className="hackathon-content">
          <div className="section-heading" data-reveal><span className="eyebrow">02 / FLAGSHIP EVENT</span><h2>Hackathon <em>2K26</em></h2><p className="heading-sub">Coding marathon to build innovative solutions.</p></div>
          <div className="theme-heading"><h3>Challenge themes</h3><span>IDEAS THAT MOVE US FORWARD</span></div>
          <div className="theme-grid">{['Generative AI & Intelligent Automation','Cybersecurity & Digital Trust','HealthTech & Wellness','AgriTech & Sustainability','Smart Education (EdTech)','Smart Cities / Urban Innovation','Open Innovation'].map((theme,index) => <article className="theme-card" data-reveal key={theme}><span>0{index + 1}</span><b>{theme}</b><i>↗</i></article>)}</div>
          <div className="hackathon-info">{[['REGISTRATION','Abstract Submission · ₹99','Shortlisted Teams · ₹299','Abstract deadline · Jan 26'],['TEAM DETAILS','2–4 members per team','Presentations start at 2:00 PM','Attend other events during free time'],['EVENT SCHEDULE','Jan 30 · 9:00 AM – 4:30 PM','Coimbatore Institute of Technology','Offline · In person']].map(([title,...details]) => <article key={title}><span>{title}</span>{details.map(detail => <p key={detail}>{detail}</p>)}</article>)}</div>
          <button className="closed-registration" disabled><span className="status-dot"/> Registration Closed</button>
        </div>
      </section>

      <section id="workshop" className="workshops-section section-pad">
        <div className="section-heading centered" data-reveal><span className="eyebrow">03 / LEARN · BUILD · INNOVATE</span><h2>Workshops</h2><p>Learn from people doing the work. Leave with skills you can put to use.</p><div className="heading-line"/></div>
        <div className="workshop-grid">{workshops.map((workshop,index) => <article className="workshop-card" data-reveal key={workshop.title} style={{'--card-delay': `${index * 90}ms`} as React.CSSProperties}><div className="workshop-image"><img src={workshop.image} alt={workshop.speaker}/><span className="workshop-index">0{index + 1}</span><span className="image-glow"/></div><div className="workshop-body"><span className="workshop-time">{workshop.date} <i/> {workshop.time}</span><h3>{workshop.title}</h3><p>{workshop.desc}</p><div className="speaker-row"><img src={workshop.image} alt=""/><div><b>{workshop.speaker}</b><small>{workshop.role}</small></div><span className="speaker-arrow">↗</span></div></div></article>)}</div>
        <div className="workshop-footer"><div><span className="eyebrow">WORKSHOP PASSES</span><b>Learn something worth keeping.</b></div><div className="price-ladder"><span>1 WORKSHOP <b>₹150</b></span><span>ANY 2 <b>₹250</b></span><span>ANY 3 <b>₹350</b></span><span>ALL 4 <b>₹450</b></span></div><Link to="/events?category=WORKSHOPS" className="btn secondary">Explore workshops <span>↗</span></Link></div>
      </section>

      <section id="sponsors" className="sponsors-section section-pad">
        <div className="sponsor-orbs" aria-hidden="true"><i/><i/><i/><i/></div>
        <div className="section-heading centered" data-reveal><span className="eyebrow">04 / PARTNERS IN INNOVATION</span><h2>Our <em>Sponsors</em></h2><p>Thank you to the partners who make Cryptera possible.</p><div className="heading-line"/></div>
        <div className="sponsor-category"><h3>Co-Sponsor</h3><div className="sponsor-feature">{sponsors.slice(0,1).map(sponsor => <SponsorCard key={sponsor.name} sponsor={sponsor} onOpen={setSponsorImage}/>)}</div></div>
        <div className="sponsor-category"><h3>Associate Sponsors</h3><div className="sponsor-grid">{sponsors.slice(1,4).map(sponsor => <SponsorCard key={sponsor.name} sponsor={sponsor} onOpen={setSponsorImage}/>)}</div></div>
        <div className="sponsor-category"><h3 className="bronze-label">Bronze Sponsor</h3><div className="sponsor-feature">{sponsors.slice(4).map(sponsor => <SponsorCard key={sponsor.name} sponsor={sponsor} onOpen={setSponsorImage}/>)}</div></div>
      </section>

      <section className="reviews-section section-pad"><div className="section-heading centered" data-reveal><span className="eyebrow">05 / FROM THE COMMUNITY</span><h2>Reviews</h2><div className="heading-line"/></div><div className="review-card" data-reveal><div className="review-top"><span className="quote-mark">“</span><div><span className="eyebrow">CRYPTERA 2025 · PARTICIPANT STORY</span><h3>{review.college}</h3></div><span className="review-count">0{reviewIndex + 1} <i>/ 0{reviews.length}</i></span></div><p className="review-text">{review.text}</p><div className="review-bottom"><span className="stars">{'★'.repeat(review.rating)}<i>{'★'.repeat(5-review.rating)}</i></span><div className="review-controls"><button aria-label="Previous testimonial" onClick={() => setReviewIndex(index => (index - 1 + reviews.length) % reviews.length)}>←</button><button aria-label="Next testimonial" onClick={() => setReviewIndex(index => (index + 1) % reviews.length)}>→</button></div></div><div className="review-progress"><span style={{transform:`scaleX(${(reviewIndex + 1) / reviews.length})`}}/></div></div></section>

      <section id="contact" className="contact-section section-pad">
        <div className="contact-heading"><span className="eyebrow">06 / GET IN TOUCH</span><h2>Say hello.<br/><em>At Cryptera.</em></h2><p>Questions about the event? Send the team a message.</p></div>
        <div className="contact-details"><div className="contact-address"><span>FIND US</span><b>Coimbatore Institute of Technology</b><p>Avinashi Road, Coimbatore, Tamil Nadu 641014</p><a href="https://maps.google.com/?q=Coimbatore+Institute+of+Technology" target="_blank" rel="noreferrer">Get directions ↗</a></div></div>
        <form className="contact-mini-form" onSubmit={handleContact}><label>Or send a message directly</label><div><input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Email address" required/><textarea name="message" placeholder="What would you like to know?" required rows={3}/><button className="btn primary">Send message <span>↗</span></button></div>{contactMessage && <p className="form-success">{contactMessage}</p>}{contactError && <p className="form-error">{contactError}</p>}</form>
      </section>
    </main>

    {sponsorImage && <div className="sponsor-lightbox" role="presentation" onClick={() => setSponsorImage(null)}><button aria-label="Close sponsor image" onClick={() => setSponsorImage(null)}>×</button><img src={sponsorImage} alt="Sponsor logo"/></div>}
  </div>;
}

function SponsorCard({ sponsor, onOpen }: { sponsor: { name: string; level: string; image: string }; onOpen: (image: string) => void }) {
  return <article className="sponsor-card" data-reveal><span>{sponsor.level}</span><button className="sponsor-logo" onClick={() => onOpen(sponsor.image)} aria-label={`View ${sponsor.name} logo`}><img src={sponsor.image} alt={sponsor.name}/></button><h4>{sponsor.name}</h4><div className="sponsor-links"><a href="https://maps.google.com/?q=Coimbatore" target="_blank" rel="noreferrer" aria-label={`Location of ${sponsor.name}`}>⌖</a><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label={`${sponsor.name} on Instagram`}>◎</a></div><i className="card-shine"/></article>;
}
