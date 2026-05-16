export default function Manifesto() {
  return (
    <section className="manifesto">
      <div className="manifesto-bg-pattern"></div>
      <div className="manifesto-glow"></div>
      <div className="manifesto-inner">
        <div className="manifesto-visual">
          <div className="manifesto-visual-border"></div>
          <img src="/stylehq2.jpg" alt="Atelier Lagos" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="manifesto-visual-label">
            <p>Atelier Lagos</p>
            <h3>Every stitch<br/>tells a story</h3>
          </div>
        </div>

        <div className="manifesto-text">
          <p className="section-eyebrow">Our Manifesto</p>
          <h2 className="section-title">Born from<br/>the <em>culture</em></h2>
          <blockquote className="manifesto-quote">
            "A Nigerian bride doesn't just wear a dress — she wears her lineage, her joy, and her power."
          </blockquote>
          <p className="manifesto-body">
            STYLE HEADQUARTER was born in Lagos from a deep reverence for Nigerian celebration culture. Every Owambe, every traditional wedding, every gele-tying ceremony is a sacred performance — and we design the costumes for queens.
          </p>
          <p className="manifesto-body">
            Our pieces blend Yoruba, Igbo, and Hausa textile traditions with contemporary silhouettes, producing gowns that are unmistakably African and undeniably global.
          </p>
          <div className="manifesto-stats">
            <div className="m-stat reveal">
              <p className="m-stat-num">8+</p>
              <p className="m-stat-label">Years in Lagos</p>
            </div>
            <div className="m-stat reveal">
              <p className="m-stat-num">500+</p>
              <p className="m-stat-label">Brides dressed</p>
            </div>
            <div className="m-stat reveal">
              <p className="m-stat-num">12</p>
              <p className="m-stat-label">Pieces per season</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
