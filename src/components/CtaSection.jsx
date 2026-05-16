export default function CtaSection() {
  return (
    <section className="cta-section">
      <div className="cta-left">
        <div className="cta-left-content">
          <p className="section-eyebrow">Be First</p>
          <h2 className="cta-title">Join the<br/>inner circle</h2>
          <p className="cta-body">
            Get first access to limited drops, private trunk shows, and exclusive Owambe collections before anyone else.
          </p>
          <div className="cta-form">
            <input type="email" placeholder="Your email address" aria-label="Email address" />
            <button type="button">Join Now</button>
          </div>
        </div>
      </div>
      <div className="cta-right">
        <div className="cta-right-pattern"></div>
        <div className="cta-right-art">
          <div className="cta-logo-big">STYLE HQ</div>
          <svg width="200" height="200" viewBox="0 0 200 200" style={{ marginTop: '-20px', opacity: 0.4 }}>
            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(212,168,83,0.3)" strokeWidth="0.5"/>
            <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(147,51,234,0.3)" strokeWidth="0.5"/>
            <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(212,168,83,0.2)" strokeWidth="0.5"/>
            <circle cx="100" cy="100" r="8" fill="rgba(212,168,83,0.4)"/>
            <line x1="100" y1="10" x2="100" y2="190" stroke="rgba(212,168,83,0.15)" strokeWidth="0.5"/>
            <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(212,168,83,0.15)" strokeWidth="0.5"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
