import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { timeline } from '../data/siteData';
import '../site.css';
import '../clone.css';

const images: Record<string, string> = {
  Inauguration: 'inauguration.png', 'Paper Presentation': 'paper-presentation.png',
  'Paper Presentation (Day 2)': 'paper-presentation.png', Hackathon: 'project-expo.png',
  'Vibe Coding': 'vibe-coding.png', 'Treasure Hunt': 'treasure-hunt.png',
  'Gen AI Workshop: From Prompts to Prototypes': 'event.png', 'CP Royale': 'cp-royale.png',
  'Selling Showdown': 'selling-showdown.png', 'Reverse Coding': 'reverse-coding.png',
  'Escape Room': 'escape-room.png', 'UI Glow-Up': 'ui-glow-up.png', 'Marvel/DC Quiz': 'marvel-dc-quiz.png',
  'PC Building': 'pc-building.png', 'Typing Thunder': 'typing-thunder.png',
  'Explore Full Stack: The Ultimate Hands-on Workshop': 'event.png', '0xDebug': '0xdebug.png',
  'Poster Design': 'poster-design.png', 'Technical Puzzle clash': 'technical-puzzle-clash.png',
  'Attack On Anime': 'attack-on-anime.png', 'Prompt Engineering': 'event.png',
  'Recall Rumble': 'recall-rumble.png', 'Cryptera Coding Contest': 'coding-contest.png',
  Chess: 'chess.png', 'Emerging Cyber Threats: Attacks, Trends, and Defense Strategies': 'workshop-cybersecurity.png',
  'Cyber Ops - Capture The Flag': 'cyber-ops.png', 'Audio Arena': 'audio-arena.png',
  'Code In Chaos': '0xdebug.png', 'Sherlock Holmes': 'sherlock-holmes.png', 'Movie Quiz': 'movie-quiz.png',
  'Pixel Decode': 'pixel-decode.png', 'IPL Auction': 'ipl-auction.png',
  'LLM and Agentic AI: Intelligent Models, Autonomy, and Future Innovations': 'event.png',
};

export default function Timeline() {
  const [day, setDay] = useState<1 | 2>(1);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);
  const items = timeline[day];
  return <main className="site-page timeline-page">
    <header className="site-nav"><Link to="/" state={{ scrollTo: 'home' }} className="brand"><img src="/images/logo.png" alt=""/> CRYPTERA <b>2K26</b></Link><nav><Link to="/" state={{ scrollTo: 'home' }}>Home</Link><Link to="/" state={{ scrollTo: 'about' }}>About</Link><Link to="/" state={{ scrollTo: 'hackathon' }}>Hackathon</Link><Link to="/" state={{ scrollTo: 'workshop' }}>Workshop</Link><Link to="/" state={{ scrollTo: 'sponsors' }}>Sponsors</Link><Link to="/events">Events</Link><Link className="current" to="/eventtimeline">Event Timeline</Link><Link to="/" state={{ scrollTo: 'contact' }}>Contact</Link></nav><Link className="site-cta" to="/register">Register</Link></header>
    <section className="page-heading"><span className="eyebrow">JANUARY 30 — 31, 2026 · CIT, COIMBATORE</span><h1>EVENT TIMELINE <em>CRYPTERA 2K26</em></h1><p>Two days of innovation, challenges, and discovery await you.</p></section>
    <div className="day-selector"><button className={day === 1 ? 'active' : ''} onClick={() => setDay(1)}><small>DAY 1</small><b>Jan 30, 2026</b></button><button className={day === 2 ? 'active' : ''} onClick={() => setDay(2)}><small>DAY 2</small><b>Jan 31, 2026</b></button></div>
    <div className="schedule-stats"><span><b>{items.length}</b> EVENTS</span><span><b>{new Set(items.map(i => i.category)).size}</b> CATEGORIES</span><span><b>{new Set(items.map(i => i.time)).size}</b> TIME SLOTS</span></div>
    <section className="timeline-list" aria-label={'Day ' + day + ' events'}>{items.map((item, index) => <article className="timeline-item" key={item.title}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div><div className="timeline-card"><img src={'/images/events/' + (images[item.title] || 'event.png')} alt="" loading="lazy"/><div className="timeline-copy"><div className="timeline-card-head"><span className="event-chip">{item.category}</span><time>{item.time}</time></div><h2>{item.title}</h2><p>{item.description}</p>{item.title === 'Inauguration' && <small>Venue · LB Conference Hall</small>}</div></div></article>)}</section>
    <div className="timeline-next">{day === 1 ? <button onClick={() => { setDay(2); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Day 1 complete — switch to Day 2 <span>→</span></button> : <p>See you at CRYPTERA 2K27! 🚀</p>}</div>
  </main>;
}
