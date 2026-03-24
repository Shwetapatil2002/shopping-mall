import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo from '../assets/logo.png'; // Update this path

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close menu when clicking on link
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navStyle = {
    backgroundColor: '#FFFFFF', // White background
    padding: '1rem 0',
    position: 'sticky',
    top: '0',
    zIndex: '1000',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    borderBottom: '1px solid #f0f0f0',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const logoContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
  };

  const logoImgStyle = {
    height: '70px',
    width: 'auto',
  };

  const logoTextStyle = {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#2C3E50', // Dark blue-gray for text
    fontFamily: "'Playfair Display', serif", // Elegant font
  };

  const desktopNavStyle = {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  };

  const linkStyle = {
    color: '#2C3E50', // Dark color for links
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    padding: '0.5rem 0',
    position: 'relative',
  };

  const mobileMenuButtonStyle = {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#2C3E50',
    cursor: 'pointer',
    padding: '0.5rem',
    zIndex: '1002',
  };

  const mobileNavStyle = {
    position: 'fixed',
    top: '0',
    right: isMenuOpen ? '0' : '-100%',
    width: '100%',
    maxWidth: '320px',
    height: '100vh',
    backgroundColor: '#FFFFFF',
    transition: 'right 0.3s ease-in-out',
    paddingTop: '80px',
    paddingBottom: '2rem',
    boxShadow: isMenuOpen ? '-5px 0 25px rgba(0,0,0,0.1)' : 'none',
    zIndex: '1001',
    overflowY: 'auto',
  };

  const mobileLinksContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    padding: '0 2rem',
  };

  const mobileLinkStyle = {
    color: '#2C3E50',
    textDecoration: 'none',
    fontSize: '1.1rem',
    fontWeight: '500',
    padding: '1rem 0',
    borderBottom: '1px solid #f0f0f0',
    width: '100%',
    display: 'block',
    transition: 'all 0.3s ease',
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '1.5rem',
    right: '1.5rem',
    background: 'none',
    border: 'none',
    color: '#2C3E50',
    cursor: 'pointer',
    padding: '0.5rem',
    zIndex: '1002',
  };

  const overlayStyle = {
    display: isMenuOpen ? 'block' : 'none',
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: '999',
  };
  return (
    <>
      <nav style={navStyle}>
        <div style={containerStyle}>
          <Link to="/" style={logoContainerStyle}>
            <img 
              src={logo} 
              alt="Elegant Textiles Logo" 
              style={logoImgStyle}
            />
            <span style={logoTextStyle}>
         NARAYANI SHOPPING MALL 
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav" style={desktopNavStyle}>
            <Link 
              to="/" 
              style={linkStyle}
              className="nav-link"
            >
              Home
            </Link>
            <Link 
              to="/mens-wear" 
              style={linkStyle}
              className="nav-link"
            >
              Men's Wear
            </Link>
            <Link 
              to="/women" 
              style={linkStyle}
              className="nav-link"
            >
              Women's Wear
            </Link>
            <Link 
              to="/kids-wear" 
              style={linkStyle}
              className="nav-link"
            >
              Kids Wear
            </Link>
            <Link 
              to="/textiles" 
              style={linkStyle}
              className="nav-link"
            >
              Textiles
            </Link>
            <Link 
              to="/contact" 
              style={linkStyle}
              className="nav-link"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button"
            style={mobileMenuButtonStyle}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="overlay" 
          style={overlayStyle} 
          onClick={closeMenu}
        />
      )}

      {/* Mobile Navigation */}
      <div className="mobile-nav" style={mobileNavStyle}>
        <button 
          style={closeButtonStyle} 
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <X size={28} />
        </button>
        <div style={mobileLinksContainerStyle}>
          <Link 
            to="/" 
            style={mobileLinkStyle} 
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Home
          </Link>
          <Link 
            to="/women" 
            style={mobileLinkStyle} 
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Women's Wear
          </Link>
          <Link 
            to="/mens-wear" 
            style={mobileLinkStyle} 
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Men's Wear
          </Link>
          <Link 
            to="/kids-wear" 
            style={mobileLinkStyle} 
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Kids Wear
          </Link>
          <Link 
            to="/textiles" 
            style={mobileLinkStyle} 
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Textiles
          </Link>
          <Link 
            to="/contact" 
            style={mobileLinkStyle} 
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* CSS Styles */}
      <style>{`
        /* Desktop hover effects */
        .nav-link:hover {
          color: #8B4513 !important;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #8B4513;
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        /* Mobile link hover effects */
        .mobile-nav-link:hover {
          color: #8B4513 !important;
          transform: translateX(5px);
        }
        
        /* Active link styling */
        .active-link {
          color: #8B4513 !important;
          font-weight: 600;
        }
        
        /* Responsive styles */
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          
          .mobile-menu-button {
            display: block !important;
          }
          
          .logo-text {
            display: block;
            font-size: 1.3rem;
          }
          
          .mobile-nav {
            max-width: 85%;
          }
        }
        
        @media (max-width: 480px) {
          .logo-text {
            display: none;
          }
          
          .mobile-nav {
            max-width: 100%;
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
          
          .mobile-links-container {
            padding: 0 1.5rem;
          }
          
          .logo-img {
            height: 35px;
          }
        }
        
        @media (min-width: 769px) {
          .mobile-nav {
            display: none !important;
          }
          
          .overlay {
            display: none !important;
          }
          
          .mobile-menu-button {
            display: none !important;
          }
        }
        
        /* Animation for mobile menu */
        .mobile-nav {
          transition: right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .overlay {
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        /* Sticky header */
        nav {
          position: sticky;
          top: 0;
          width: 100%;
        }
        
        /* Ensure logo is visible on all screens */
        .logo-container {
          min-width: 120px;
        }
      `}</style>
    </>
  );
}

export default Header;