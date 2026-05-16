import { Link } from 'react-router-dom';

export default function Lookbook() {
  return (
    <section className="lookbook">
      <div className="lookbook-header">
        <div>
          <p className="section-eyebrow">Editorial</p>
          <h2 className="section-title">2026 <em>Lookbook</em></h2>
        </div>
        <Link to="/" className="view-all">See all looks →</Link>
      </div>
      <div className="lookbook-grid">
        <div className="look-card reveal">
          <div className="look-card-bg lk-1" style={{ backgroundImage: 'url(/stylehq1.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <p className="look-card-num">01</p>
          <div className="look-card-overlay"></div>
          <div className="look-card-label"><p>Bridal</p><h4>The Ivory Queen</h4></div>
        </div>
        <div className="look-card reveal">
          <div className="look-card-bg lk-2" style={{ backgroundImage: 'url(/stylehq2.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <p className="look-card-num">02</p>
          <div className="look-card-overlay"></div>
          <div className="look-card-label"><p>Owambe</p><h4>Purple Reign</h4></div>
        </div>
        <div className="look-card reveal">
          <div className="look-card-bg lk-3" style={{ backgroundImage: 'url(/stylehq3.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <p className="look-card-num">03</p>
          <div className="look-card-overlay"></div>
          <div className="look-card-label"><p>Traditional</p><h4>Aso-Oke Gold</h4></div>
        </div>
        <div className="look-card reveal">
          <div className="look-card-bg lk-4" style={{ backgroundImage: 'url(/stylehq4.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <p className="look-card-num">04</p>
          <div className="look-card-overlay"></div>
          <div className="look-card-label"><p>Evening</p><h4>Night Ceremony</h4></div>
        </div>
        <div className="look-card reveal">
          <div className="look-card-bg lk-5" style={{ backgroundImage: 'url(/stylehq1.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <p className="look-card-num">05</p>
          <div className="look-card-overlay"></div>
          <div className="look-card-label"><p>Gele</p><h4>The Crown</h4></div>
        </div>
      </div>
    </section>
  );
}
