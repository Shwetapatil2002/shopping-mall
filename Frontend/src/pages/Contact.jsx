import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import storeImage from '../assets/contact.png';
function Contact() {
  const headerStyle = {
   backgroundImage: `url(${storeImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: 'clamp(2rem, 8vw, 4rem) 1rem',
    textAlign: 'center',
    color: '#FFFFFF',
    position: 'relative',
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
  };

  const titleStyle = {
    fontSize: 'clamp(2rem, 6vw, 3rem)',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
  };

  const subtitleStyle = {
    fontSize: 'clamp(1rem, 3vw, 1.3rem)',
    opacity: '0.95',
    textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: 'clamp(1.5rem, 5vw, 3rem) 1rem',
  };

  const mapSectionStyle = {
    backgroundColor: '#F5F5DC',
    padding: 'clamp(2rem, 5vw, 3rem) 1rem',
    borderRadius: '16px',
    marginBottom: 'clamp(2rem, 5vw, 3rem)',
  };

  const sectionTitleStyle = {
    fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
    color: '#8B4513',
  };

  const mapsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 'clamp(1rem, 3vw, 2rem)',
  };

  const mapContainerStyle = {
    position: 'relative',
    width: '100%',
    height: 'clamp(300px, 50vw, 400px)',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 6px 24px rgba(0,0,0,0.15)',
  };

  const mapTitleStyle = {
    fontSize: 'clamp(1.1rem, 3.5vw, 1.3rem)',
    fontWeight: '600',
    color: '#8B4513',
    marginBottom: '0.8rem',
    textAlign: 'center',
  };

  const storeHoursStyle = {
    backgroundColor: '#FFFFFF',
    padding: 'clamp(1.5rem, 4vw, 2rem)',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    maxWidth: '800px',
    margin: '0 auto',
  };

  const hoursGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginTop: '1.5rem',
  };

  const storeHoursCardStyle = {
    backgroundColor: '#F9F9F9',
    padding: '1.5rem',
    borderRadius: '10px',
  };

  const storeNameStyle = {
    fontSize: 'clamp(1rem, 3vw, 1.2rem)',
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: '1rem',
    textAlign: 'center',
    borderBottom: '2px solid #8B4513',
    paddingBottom: '0.5rem',
  };

  const simplifiedHoursStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.8rem 0',
    fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
    color: '#333',
    borderBottom: '1px dashed #E5E5E5',
  };

  const dayRangeStyle = {
    fontWeight: '600',
    color: '#8B4513',
  };

  const mediaStyles = `
    @media (max-width: 480px) {
      .simplified-hours {
        flex-direction: column;
        align-items: center;
        gap: 0.25rem;
        text-align: center;
      }
    }
  `;

  return (
    <>
      <style>{mediaStyles}</style>
      <div>
        {/* Header Section */}
        <div style={headerStyle}>
          <div style={overlayStyle}></div>
          <div style={contentStyle}>
            <h1 style={titleStyle}>Contact Us</h1>
            <p style={subtitleStyle}>Visit our stores in Jogipet & Narayankhed</p>
          </div>
        </div>

        <div style={containerStyle}>
          {/* Maps Section - Both Locations */}
          <div style={mapSectionStyle}>
            <h2 style={sectionTitleStyle}>Find Our Stores</h2>
            <div style={mapsGridStyle}>
              {/* Jogipet Map - Exact Mall Location */}
              <div>
                <h3 style={mapTitleStyle}>📍 Narayani Shopping Mall - Jogipet</h3>
                <div style={mapContainerStyle}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000.123456789!2d78.0717949!3d17.8365445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcc050011bcab9f%3A0x370ae6a7b72a3609!2sNarayani%20Shopping%20Mall%20-%20Jogipet!5e1!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Narayani Shopping Mall - Jogipet"
                  ></iframe>
                </div>
                <p style={{ textAlign: 'center', marginTop: '0.8rem', fontSize: '0.9rem', color: '#666' }}>
                  Narayani Shopping Mall, Main Road, Jogipet - 502270<br />
                  📞 +91 9642387143
                </p>
              </div>

              {/* Narayankhed Map - Exact Mall Location */}
              <div>
                <h3 style={mapTitleStyle}>📍 Narayani Mega Shopping Mall - Narayankhed</h3>
                <div style={mapContainerStyle}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2000.123456789!2d77.775121!3d18.0366055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcea29e0010766f%3A0x66d749fc0317a90e!2sNarayani%20Mega%20Shopping%20Mall!5e1!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Narayani Mega Shopping Mall - Narayankhed"
                  ></iframe>
                </div>
                <p style={{ textAlign: 'center', marginTop: '0.8rem', fontSize: '0.9rem', color: '#666' }}>
                  Narayani Mega Shopping Mall, Bus Stand Road, Narayankhed - 502286<br />
                  📞 +91 9642387143
                </p>
              </div>
            </div>
          </div>

          {/* Store Hours Section */}
          <div>
            <h2 style={sectionTitleStyle}>Store Hours</h2>
            <div style={storeHoursStyle}>
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <Clock size={40} color="#8B4513" style={{ margin: '0 auto' }} />
              </div>
              
              <div style={hoursGridStyle}>
                {/* Jogipet Hours */}
                <div style={storeHoursCardStyle}>
                  <h3 style={storeNameStyle}>Jogipet Store</h3>
                  <div style={simplifiedHoursStyle} className="simplified-hours">
                    <span style={dayRangeStyle}>Monday - Sunday</span>
                    <span>9:30 AM - 10:00 PM</span>
                  </div>
                </div>

                {/* Narayankhed Hours */}
                <div style={storeHoursCardStyle}>
                  <h3 style={storeNameStyle}>Narayankhed Store</h3>
                  <div style={simplifiedHoursStyle} className="simplified-hours">
                    <span style={dayRangeStyle}>Monday - Sunday</span>
                    <span>10:00 AM - 10:00 PM</span>
                  </div>
                </div>
              </div>

              <p style={{ 
                textAlign: 'center', 
                marginTop: '1.5rem', 
                padding: '0.8rem',
                backgroundColor: '#8B4513',
                color: '#FFF8DC',
                borderRadius: '8px',
                fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                fontWeight: '500'
              }}>
                🕐 Both stores open 7 days a week including Sundays!
              </p>
            </div>
          </div>

          {/* Additional Contact Info */}
          <div style={{ 
            marginTop: '3rem', 
            textAlign: 'center',
            padding: '2rem',
            backgroundColor: '#FFF8DC',
            borderRadius: '16px'
          }}>
            <h3 style={{ color: '#8B4513', fontSize: 'clamp(1.2rem, 4vw, 1.5rem)', marginBottom: '1rem' }}>
              Need Help?
            </h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={20} color="#8B4513" />
                <span style={{ color: '#555' }}>+91 9642387143 (Both Stores)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;