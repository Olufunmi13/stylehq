import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-pattern"></div>
      <div className="hero-glow"></div>
      <div className="hero-glow-gold"></div>

      <div className="hero-model">
        <div className="hero-model-art">
          <img src="/stylehq1.jpg" alt="Hero Model" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
        </div>

        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.06 }} viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="adire" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="8" fill="none" stroke="#D4A853" strokeWidth="0.5"/>
              <circle cx="20" cy="20" r="3" fill="#D4A853" opacity="0.5"/>
              <line x1="0" y1="20" x2="40" y2="20" stroke="#D4A853" strokeWidth="0.3"/>
              <line x1="20" y1="0" x2="20" y2="40" stroke="#D4A853" strokeWidth="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="600" fill="url(#adire)"/>
        </svg>
      </div>

      <div className="hero-content">
        <div className="hero-tag">
          <div className="hero-tag-dot"></div>
          <span>Exclusive Bridal Collection 2026</span>
        </div>
        <h1 className="hero-title">Dressed for</h1>
        <span className="hero-title-accent">Royalty.</span>
        <p className="hero-sub">
          Bespoke Nigerian bridal couture and Owambe fashion crafted for women who command every room they enter. Limited pieces. Timeless presence.
        </p>
        <div className="hero-actions">
          <Link to="/" className="btn-gold">View Collections</Link>
          <Link to="/" className="btn-outline">Our Lookbook</Link>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-bar"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
