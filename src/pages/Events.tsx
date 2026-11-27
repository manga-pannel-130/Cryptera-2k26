import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { eventGroups, type SiteEvent } from '../data/siteData';
import '../site.css';
import '../clone.css';

const tabs = ['TECHNICAL EVENTS', 'FLAGSHIP EVENTS', 'WORKSHOPS', 'NON-TECHNICAL EVENTS', 'ONLINE EVENTS'];
const artwork: Record<string, string> = {
  '0xDebug': '0xdebug.png', 'Code In Chaos': '0xdebug.png', 'CP Royale': 'cp-royale.png',
  'Cryptera Coding Contest': 'coding-contest.png', 'Cyber Ops - Capture The Flag': 'cyber-ops.png',
  'Pixel Decode': 'pixel-decode.png', 'Prompt Engineering': 'event.png', 'Reverse Coding': 'reverse-coding.png',
  'Technical Puzzle clash': 'technical-puzzle-clash.png', 'UI Glow-Up': 'ui-glow-up.png',
  'Vibe Coding': 'vibe-coding.png', Hackathon: 'project-expo.png', 'Project Showcase': 'project-expo.png',
  'Project Expo': 'project-expo.png', 'PC Building': 'pc-building.png', 'Paper Presentation': 'paper-presentation.png',
  'Gen AI Workshop: From Prompts to Prototypes': 'event.png',
  'Explore Full Stack: The Ultimate Hands-on Workshop': 'event.png',
  'Emerging Cyber Threats: Attacks, Trends, and Defense Strategies': 'workshop-cybersecurity.png',
  'LLM and Agentic AI: Intelligent Models, Autonomy, and Future Innovations': 'event.png',
  'Attack On Anime': 'attack-on-anime.png', 'Audio Arena': 'audio-arena.png', Chess: 'chess.png',
  'Escape Room': 'escape-room.png', 'IPL Auction': 'ipl-auction.png', 'Marvel/DC Quiz': 'marvel-dc-quiz.png',
  'Movie Quiz': 'movie-quiz.png', 'Poster Design': 'poster-design.png', 'Recall Rumble': 'recall-rumble.png',
  'Selling Showdown': 'selling-showdown.png', 'Sherlock Holmes': 'sherlock-holmes.png',
  'Treasure Hunt': 'treasure-hunt.png', 'Typing Thunder': 'typing-thunder.png',
};

export default function Events() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [active, setActive] = useState(initialCategory && tabs.includes(initialCategory) ? initialCategory : tabs[0]);
  const [selected, setSelected] = useState<SiteEvent | null>(null);
  const selectCategory = (tab: string) => { setActive(tab); setSearchParams({ category: tab }); };
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);
  const events = active === 'ONLINE EVENTS' ? eventGroups['FLAGSHIP EVENTS'] : eventGroups[active] || [];
  return <main className="site-page events-page">
    <header className="site-nav"><Link to="/" state={{ scrollTo: 'home' }} className="brand"><img src="/images/logo.png" alt=""/> CRYPTERA <b>2K26</b></Link><nav><Link to="/" state={{ scrollTo: 'home' }}>Home</Link><Link to="/" state={{ scrollTo: 'about' }}>About</Link><Link to="/" state={{ scrollTo: 'hackathon' }}>Hackathon</Link><Link to="/" state={{ scrollTo: 'workshop' }}>Workshop</Link><Link to="/" state={{ scrollTo: 'sponsors' }}>Sponsors</Link><Link className="current" to="/events">Events</Link><Link to="/eventtimeline">Event Timeline</Link><Link to="/" state={{ scrollTo: 'contact' }}>Contact</Link></nav><Link className="site-cta" to="/register">Register</Link></header>
    <section className="page-heading"><span className="eyebrow">CRYPTERA 2K26 · JAN 30—31</span><h1>EVENTS</h1><p>Choose your battle pass. Find your challenge.</p></section>
    <section className="passes">
      <article className="pass-card featured"><span className="eyebrow">🔥 ULTIMATE PASS</span><strong>₹299</strong><p>Unlock all technical + non-technical events</p><a href="#event-list" onClick={() => selectCategory('TECHNICAL EVENTS')}>Explore pass <span>↗</span></a></article>
      <article className="pass-card"><span className="eyebrow">⚡ TECH ELITE PASS</span><strong>₹279</strong><p>Access all technical events</p><a href="#event-list" onClick={() => selectCategory('TECHNICAL EVENTS')}>Explore pass <span>↗</span></a></article>
    </section>
    <p className="notice"><span>ⓘ</span> On-spot registration is available for event passes. Flagship events are also available for online registration.</p>
    <section id="event-list" className="event-list-wrap"><div className="filter-tabs" role="tablist">{tabs.map(tab => <button key={tab} className={tab === active ? 'selected' : ''} onClick={() => selectCategory(tab)}>{tab}</button>)}</div>
      <div className="site-event-grid">{events.map((event) => <article className="site-event-card" key={event.title}><div className="card-top"><span className="event-chip">{event.category}</span>{event.prize && <span className="prize">PRIZE POOL: <b>{event.prize}</b></span>}</div><div className="event-art"><img src={'/images/events/' + (artwork[event.title] || 'event.png')} alt="" loading="lazy"/><span>{event.title}</span></div><h2>{event.title}</h2><p>{event.description}</p>{event.time && <small>{event.time}</small>}<button className="details-button" onClick={() => setSelected(event)}>VIEW DETAILS <span>↗</span></button></article>)}</div>
      {events.length === 0 && <p className="empty-state">Details will be announced soon.</p>}
    </section>
    {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="event-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" aria-label="Close" onClick={() => setSelected(null)}>×</button><span className="event-chip">{selected.category}</span><h2 id="modal-title">{selected.title}</h2><p>{selected.description}</p>{selected.time && <p className="modal-meta">{selected.time}</p>}{selected.prize && <p className="modal-meta">Prize pool: {selected.prize}</p>}<p className="modal-footnote">On-spot registration is available at the venue. Flagship event registrations are handled through the official registration desk.</p></section></div>}
  </main>;
}
