import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="cryptera-footer">
      <Link to="/" className="brand-lockup" aria-label="Cryptera home">
        <img src="/images/logo.png" alt="" />
        <span>CRYPTERA<br /><b>2K26</b></span>
      </Link>
      <p>© 2026 Cryptera 2K26 · Department of Computer Science and Engineering<br />Coimbatore Institute of Technology</p>
      <div>
        <Link to="/" state={{ scrollTo: 'home' }}>Back to top ↑</Link>
        <small>UI/UX clone of the original Cryptera website<br />Entirely built by Vishal Madhav</small>
      </div>
    </footer>
  );
}
