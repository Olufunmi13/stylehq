import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <p className="footer-brand">STYLE<span>HEADQUARTER</span></p>
          <p className="footer-tagline">Bespoke Nigerian bridal couture and Owambe fashion. Crafted in Lagos. Worn by queens.</p>
          <div className="footer-social">
            <Link to="/" className="social-btn" aria-label="Instagram">IG</Link>
            <Link to="/" className="social-btn" aria-label="Twitter">TW</Link>
            <Link to="/" className="social-btn" aria-label="TikTok">TK</Link>
            <Link to="/" className="social-btn" aria-label="WhatsApp">WA</Link>
          </div>
        </div>
        <div className="footer-col">
          <h4>Collections</h4>
          <ul>
            <li><Link to="/">Bridal Gowns</Link></li>
            <li><Link to="/">Owambe</Link></li>
            <li><Link to="/">Traditional</Link></li>
            <li><Link to="/">Evening Wear</Link></li>
            <li><Link to="/">Gele & Accessories</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Atelier</h4>
          <ul>
            <li><Link to="/">Our Story</Link></li>
            <li><Link to="/">The Process</Link></li>
            <li><Link to="/">Lookbook</Link></li>
            <li><Link to="/">Press</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><Link to="/book">Book Consultation</Link></li>
            <li><Link to="/">Sizing Guide</Link></li>
            <li><Link to="/">Shipping & Returns</Link></li>
            <li><Link to="/">WhatsApp Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 STYLE HEADQUARTER. All rights reserved. Lagos, Nigeria.</p>
        <div className="footer-badge">Limited drops available</div>
      </div>
    </footer>
  );
}
