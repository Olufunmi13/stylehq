import { useState } from 'react';

export default function Consultation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    purpose: '',
    date: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert('Consultation request submitted! We will contact you soon.');
    setFormData({ name: '', email: '', purpose: '', date: '' });
  };

  return (
    <section className="consultation-page">
      <div className="consultation-bg"></div>
      <div className="consultation-glow"></div>
      
      <div className="consultation-container">
        <div className="consultation-header">
          <p className="section-eyebrow">Atelier Lagos</p>
          <h1 className="section-title">Book a <em>Consultation</em></h1>
          <p className="consultation-sub">
            Let's begin the journey of bringing your dream attire to life. Fill out the details below to schedule an online meetup with our design team.
          </p>
        </div>

        <form className="consultation-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              placeholder="Queen Amina" 
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              placeholder="amina@royal.com" 
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="purpose">Purpose of Enquiry</label>
            <select 
              id="purpose" 
              name="purpose" 
              required 
              value={formData.purpose}
              onChange={handleChange}
            >
              <option value="" disabled>Select a purpose</option>
              <option value="Bridal Couture">Bridal Couture (Wedding Dress)</option>
              <option value="Aso-Ebi / Owambe">Aso-Ebi / Owambe</option>
              <option value="Evening Wear">Evening Wear</option>
              <option value="Traditional Attire">Traditional Attire</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Desired Date for Online Meetup</label>
            <input 
              type="datetime-local" 
              id="date" 
              name="date" 
              required 
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-gold form-submit">
            Schedule Meetup
          </button>
        </form>
      </div>
    </section>
  );
}
