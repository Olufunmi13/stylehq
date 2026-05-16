import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <Link to="/" className="nav-logo" aria-label="Style Headquarter Home">
        STYLE<span>HEADQUARTER</span>
      </Link>
      <ul className="nav-links">
        <li><Link to="/">Collections</Link></li>
        <li><Link to="/">Bridal</Link></li>
        <li><Link to="/">Owambe</Link></li>
        <li><Link to="/">Atelier</Link></li>
      </ul>
      <Link to="/book" className="nav-cta">Book Consultation</Link>
    </nav>
  );
}
