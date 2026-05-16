import { Link } from 'react-router-dom';

export default function Collections() {
  return (
    <section className="collections">
      <div className="collections-header">
        <div>
          <p className="section-eyebrow">The Collections</p>
          <h2 className="section-title">Wear the <em>ceremony</em></h2>
        </div>
        <Link to="/" className="view-all">View all collections →</Link>
      </div>

      <div className="collections-grid">
        <div className="col-card reveal">
          <div className="col-card-bg bg-1" style={{ height: '100%', backgroundImage: 'url(/stylehq3.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          </div>
          <div className="col-card-overlay"></div>
          <div className="col-card-content">
            <p className="col-card-cat">Bridal Couture</p>
            <p className="col-card-name">The Royal Bride</p>
            <div className="col-card-arrow">→</div>
          </div>
        </div>

        <div className="col-card reveal">
          <div className="col-card-bg bg-2" style={{ height: '100%', backgroundImage: 'url(/stylehq4.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          </div>
          <div className="col-card-overlay"></div>
          <div className="col-card-content">
            <p className="col-card-cat">Owambe</p>
            <p className="col-card-name">Aso-Ebi Luxe</p>
            <div className="col-card-arrow">→</div>
          </div>
        </div>

        <div className="col-card reveal">
          <div className="col-card-bg bg-3" style={{ height: '100%', backgroundImage: 'url(/stylehq1.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          </div>
          <div className="col-card-overlay"></div>
          <div className="col-card-content">
            <p className="col-card-cat">Traditional</p>
            <p className="col-card-name">Yoruba Heritage</p>
            <div className="col-card-arrow">→</div>
          </div>
        </div>

        <div className="col-card reveal">
          <div className="col-card-bg bg-4" style={{ height: '100%', backgroundImage: 'url(/stylehq2.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <div className="col-card-overlay"></div>
          <div className="col-card-content">
            <p className="col-card-cat">Evening Wear</p>
            <p className="col-card-name">Night of Gold</p>
            <div className="col-card-arrow">→</div>
          </div>
        </div>

        <div className="col-card reveal">
          <div className="col-card-bg bg-5" style={{ height: '100%', backgroundImage: 'url(/stylehq3.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <div className="col-card-overlay"></div>
          <div className="col-card-content">
            <p className="col-card-cat">Gele & Accessories</p>
            <p className="col-card-name">The Crown Edit</p>
            <div className="col-card-arrow">→</div>
          </div>
        </div>
      </div>
    </section>
  );
}
