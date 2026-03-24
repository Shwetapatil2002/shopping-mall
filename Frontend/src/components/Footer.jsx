import { MapPin, Phone, Mail, Clock } from 'lucide-react';

function Footer() {
  const footerStyle = {
    backgroundColor: '#2C1810',
    color: '#FFF8DC',
    padding: '3rem 1rem 1rem',
    marginTop: '4rem',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem',
  };

  const sectionTitleStyle = {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#D4AF37',
  };

  const listStyle = {
    listStyle: 'none',
    padding: '0',
    margin: '0',
  };

  const listItemStyle = {
    marginBottom: '0.8rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem',
    fontSize: '0.95rem',
    lineHeight: '1.6',
  };

  const linkStyle = {
    color: '#FFF8DC',
    textDecoration: 'none',
    transition: 'color 0.3s',
  };

  const copyrightStyle = {
    borderTop: '1px solid #4A3428',
    paddingTop: '1.5rem',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: '#C8B8A8',
  };

  const storeAddressStyle = {
    marginBottom: '1rem',
    padding: '0.8rem',
    backgroundColor: 'rgba(255, 248, 220, 0.1)',
    borderRadius: '8px',
  };

  const storeNameStyle = {
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: '0.3rem',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={gridStyle}>
          <div>
            <h3 style={sectionTitleStyle}>About Us</h3>
            <p style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>
              NARAYANI SHOPPING MALL brings you the finest collection of textiles, men's wear, and kids wear.
              Quality and elegance in every thread.
            </p>
          </div>

          <div>
            <h3 style={sectionTitleStyle}>Quick Links</h3>
            <ul style={listStyle}>
              <li style={listItemStyle}>
                <a href="/" style={linkStyle}>Home</a>
              </li>
              <li style={listItemStyle}>
                <a href="/mens-wear" style={linkStyle}>Men's Wear</a>
              </li>
              <li style={listItemStyle}>
                <a href="/kids-wear" style={linkStyle}>Kids Wear</a>
              </li>
              <li style={listItemStyle}>
                <a href="/textiles" style={linkStyle}>Textiles</a>
              </li>
              <li style={listItemStyle}>
                <a href="/contact" style={linkStyle}>Contact Us</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 style={sectionTitleStyle}>Our Stores</h3>
            
            {/* Jogipet Store */}
            <div style={storeAddressStyle}>
              <div style={storeNameStyle}>Narayani Shopping Mall - Jogipet</div>
              <ul style={{ ...listStyle, marginTop: '0.5rem' }}>
                <li style={listItemStyle}>
                  <MapPin size={18} style={{ flexShrink: '0', marginTop: '2px' }} />
                  <span>Main Road, Jogipet, Sangareddy District, Telangana - 502270</span>
                </li>
                <li style={listItemStyle}>
                  <Phone size={18} style={{ flexShrink: '0', marginTop: '2px' }} />
                  <span>+91 9642387143</span>
                </li>
              </ul>
            </div>

            {/* Narayankhed Store */}
            <div style={storeAddressStyle}>
              <div style={storeNameStyle}>Narayani Mega Shopping Mall - Narayankhed</div>
              <ul style={{ ...listStyle, marginTop: '0.5rem' }}>
                <li style={listItemStyle}>
                  <MapPin size={18} style={{ flexShrink: '0', marginTop: '2px' }} />
                  <span>Bus Stand Road, Narayankhed, Sangareddy District, Telangana - 502286</span>
                </li>
                <li style={listItemStyle}>
                  <Phone size={18} style={{ flexShrink: '0', marginTop: '2px' }} />
                  <span>+91 9642387143</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div style={copyrightStyle}>
          <p>&copy; 2026 NARAYANI SHOPPING MALL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;