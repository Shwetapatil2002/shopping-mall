import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Zap, Snowflake, Flame, Sparkles, Star, Crown, Heart, Shirt, Baby, Scissors, Gem, Gift, ShoppingBag, Tag, Clock, TrendingUp, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

// Get API URL from environment variable
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Cloudinary Image Component for optimization
const CloudinaryImage = ({ src, alt, width, height, className, style, quality = 'auto', format = 'auto' }) => {
  const [optimizedSrc, setOptimizedSrc] = useState(src);
  
  useEffect(() => {
    // Check if it's a Cloudinary URL
    if (src && src.includes('cloudinary.com')) {
      // Extract base URL and add transformations
      const urlParts = src.split('/upload/');
      if (urlParts.length === 2) {
        // Add transformations: responsive, quality optimization, and format conversion
        let transformations = `q_${quality},f_${format},c_fill`;
        
        // Add width and height if provided
        if (width) transformations = `w_${width},${transformations}`;
        if (height) transformations = `h_${height},${transformations}`;
        
        // Add responsive flag for automatic sizing
        if (!width && !height) transformations = `c_limit,w_auto,dpr_auto,${transformations}`;
        
        setOptimizedSrc(`${urlParts[0]}/upload/${transformations}/${urlParts[1]}`);
      }
    }
  }, [src, width, height, quality, format]);
  
  return (
    <img 
      src={optimizedSrc} 
      alt={alt} 
      style={style}
      className={className}
      loading="lazy"
      onError={(e) => {
        // Fallback to original URL if optimized fails
        if (e.target.src !== src) {
          e.target.src = src;
        }
      }}
    />
  );
};

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [, setScrollY] = useState(0);
  
  // State for hero slides
  const [heroSlides, setHeroSlides] = useState([]);
  
  // State for collections from backend
  const [festivalOffers, setFestivalOffers] = useState([]);
  const [weddingCollection, setWeddingCollection] = useState([]);
  const [winterCollection, setWinterCollection] = useState([]);
  const [hotDeals, setHotDeals] = useState([]);
  const [freshArrivals, setFreshArrivals] = useState([]);
  const [sareeCollection, setSareeCollection] = useState([]);
  const [kidsCollection, setKidsCollection] = useState([]);
  const [mensCollection, setMensCollection] = useState([]);
  const [textilesCollection, setTextilesCollection] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const sectionsRef = useRef([]);

  // Default slides in case API fails
  const defaultSlides = [
    {
      image: 'https://media.istockphoto.com/id/849698772/photo/bollywood-dancers-dress.webp?a=1&b=1&s=612x612&w=0&k=20&c=6kFoJgd1te7a-kNXEg06gaDrnXlNvfTV33uBpAarkhA=',
      title: 'Womens Fashion Collection',
      subtitle: 'Beautiful Wedding Collections',
      buttonText: 'Shop Now',
      buttonLink: '/contact'
    },
    {
      image: 'https://media.istockphoto.com/id/1041286698/photo/row-of-mens-shirts-in-blue-colors-on-hanger.webp?a=1&b=1&s=612x612&w=0&k=20&c=4FrWv1JyRRHRuKNqtrFOGcu1v9qgY68BD_hFJrDVjVA=',
      title: 'Premium Mens Collection',
      subtitle: 'Discover elegance in every stitch',
      buttonText: 'Shop Now',
      buttonLink: '/contact'
    },
    {
      image: 'https://plus.unsplash.com/premium_photo-1661274061055-6f6d0f110ba6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGtpZHMlMjBmYXNoaW9ucyUyMGNsb3Roc3xlbnwwfHwwfHx8MA%3D%3D',
      title: 'Kids Fashion Collection',
      subtitle: 'Comfort and style for your little ones',
      buttonText: 'Shop Now',
      buttonLink: '/contact'
    },
    {
      image: 'https://images.unsplash.com/photo-1542044801-30d3e45ae49a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGV4dGlsZXxlbnwwfHwwfHx8MA%3D%3D',
      title: 'Textiles Collection',
      subtitle: 'Quality fabrics for every occasion',
      buttonText: 'Shop Now',
      buttonLink: '/contact'
    },
  ];

  // Fetch all collections from backend
  useEffect(() => {
    fetchAllCollections();
    fetchHeroSlides();
  }, []);

  const fetchHeroSlides = async () => {
    try {
      const response = await fetch(`${API_URL}/api/hero-slides`);
      const data = await response.json();
      
      if (data.success && data.slides.length > 0) {
        setHeroSlides(data.slides);
      } else {
        setHeroSlides(defaultSlides);
      }
    } catch (error) {
      console.error('Error fetching hero slides:', error);
      setHeroSlides(defaultSlides);
    }
  };

  const fetchAllCollections = async () => {
    try {
      setLoading(true);
      
      // Fetch festival offers
      const festivalRes = await fetch(`${API_URL}/api/products?collection=festival&limit=3`);
      const festivalData = await festivalRes.json();
      if (festivalData.success) setFestivalOffers(festivalData.products);

      // Fetch wedding collection
      const weddingRes = await fetch(`${API_URL}/api/products?collection=wedding&limit=6`);
      const weddingData = await weddingRes.json();
      if (weddingData.success) setWeddingCollection(weddingData.products);

      // Fetch winter collection
      const winterRes = await fetch(`${API_URL}/api/products?collection=winter&limit=4`);
      const winterData = await winterRes.json();
      if (winterData.success) setWinterCollection(winterData.products);

      // Fetch hot deals
      const hotDealsRes = await fetch(`${API_URL}/api/products?collection=hot-deals&limit=3`);
      const hotDealsData = await hotDealsRes.json();
      if (hotDealsData.success) setHotDeals(hotDealsData.products);

      // Fetch fresh arrivals
      const freshRes = await fetch(`${API_URL}/api/products?collection=fresh-arrivals&limit=4`);
      const freshData = await freshRes.json();
      if (freshData.success) setFreshArrivals(freshData.products);

      // Fetch saree collection
      const sareeRes = await fetch(`${API_URL}/api/products?category=womens&subCategory=sarees&limit=4`);
      const sareeData = await sareeRes.json();
      if (sareeData.success) setSareeCollection(sareeData.products);

      // Fetch kids collection
      const kidsRes = await fetch(`${API_URL}/api/products?category=kids&limit=4`);
      const kidsData = await kidsRes.json();
      if (kidsData.success) setKidsCollection(kidsData.products);

      // Fetch mens collection
      const mensRes = await fetch(`${API_URL}/api/products?category=mens&limit=4`);
      const mensData = await mensRes.json();
      if (mensData.success) setMensCollection(mensData.products);

      // Fetch textiles collection
      const textilesRes = await fetch(`${API_URL}/api/products?category=textiles&limit=4`);
      const textilesData = await textilesRes.json();
      if (textilesData.success) setTextilesCollection(textilesData.products);

    } catch (error) {
      console.error('Error fetching collections:', error);
    } finally {
      setLoading(false);
    }
  };

  // Check mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll animation
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      sectionsRef.current.forEach((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
          
          if (isVisible) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero slider
  useEffect(() => {
    if (heroSlides.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const getAnimationDelay = (index) => {
    return `${index * 0.1}s`;
  };

  const styles = {
    sliderContainer: {
      position: 'relative',
      width: '100%',
      height: isMobile ? '60vh' : '70vh',
      minHeight: '400px',
      maxHeight: isMobile ? '500px' : '600px',
      overflow: 'hidden',
    },

    slide: (index) => ({
      position: 'absolute',
      width: '100%',
      height: '100%',
      opacity: index === currentSlide ? 1 : 0,
      transition: 'opacity 0.8s ease-in-out',
      backgroundImage: heroSlides[index] ? `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3))` : 'none',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }),

    slideContent: {
      textAlign: 'center',
      color: '#FFFFFF',
      padding: '0 1rem',
      maxWidth: '800px',
      animation: 'slideInUp 0.8s ease',
    },

    slideTitle: {
      fontSize: isMobile ? '2rem' : '3.5rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
    },

    slideSubtitle: {
      fontSize: isMobile ? '1rem' : '1.5rem',
      marginBottom: '2rem',
      textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
    },

    exploreButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: '#8B4513',
      color: '#FFF8DC',
      padding: isMobile ? '0.6rem 1.2rem' : '0.8rem 1.5rem',
      borderRadius: '4px',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      fontSize: isMobile ? '0.9rem' : '1rem',
    },

    section: {
      width: '100%',
      margin: '0 auto',
      padding: isMobile ? '2rem 1rem' : '3rem 2rem',
      overflow: 'hidden',
      opacity: 0,
      transform: 'translateY(50px)',
      transition: 'all 0.8s ease',
    },

    sectionTitle: {
      fontSize: isMobile ? '1.5rem' : '2.5rem',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '2rem',
      color: '#8B4513',
      padding: '0 1rem',
      position: 'relative',
      display: 'inline-block',
    },

    categoryHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      padding: '0 1rem',
      flexWrap: 'wrap',
      gap: '1rem',
    },

    categoryTitle: {
      fontSize: isMobile ? '1.3rem' : '1.8rem',
      fontWeight: 'bold',
      color: '#8B4513',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },

    navButton: {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'rgba(139, 69, 19, 0.8)',
      border: 'none',
      color: '#FFF8DC',
      padding: isMobile ? '0.8rem' : '1rem',
      cursor: 'pointer',
      fontSize: isMobile ? '1.2rem' : '1.5rem',
      transition: 'all 0.3s ease',
      zIndex: 10,
      borderRadius: '50%',
      width: isMobile ? '40px' : '50px',
      height: isMobile ? '40px' : '50px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },

    dotsContainer: {
      position: 'absolute',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '0.5rem',
      zIndex: 10,
    },

    dot: (index) => ({
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      background: index === currentSlide ? '#D4AF37' : 'rgba(255, 255, 255, 0.5)',
      cursor: 'pointer',
      border: 'none',
      transition: 'background-color 0.3s',
    }),
  };

  const mediaStyles = `
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    @keyframes slideInLeft {
      from { transform: translateX(-100px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideInRight {
      from { transform: translateX(100px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideInUp {
      from { transform: translateY(50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    @keyframes slideInDown {
      from { transform: translateY(-50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }

    @keyframes glow {
      0%, 100% { box-shadow: 0 0 10px rgba(212, 175, 55, 0.3); }
      50% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.6); }
    }

    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }

    @keyframes wave {
      0% { transform: translateX(0); }
      50% { transform: translateX(-10px); }
      100% { transform: translateX(0); }
    }

    @keyframes snowfall {
      0% { transform: translateY(-100px) rotate(0deg); opacity: 0; }
      100% { transform: translateY(100vh) rotate(360deg); opacity: 1; }
    }

    /* Wedding Collection - Clean Elegant Style with Effects */
    .wedding-section {
      background: #FDF5F0 !important;
      position: relative;
      padding: ${isMobile ? '2rem 1rem' : '4rem 2rem'} !important;
      border-top: 3px solid #D4AF37;
      border-bottom: 3px solid #D4AF37;
      transition: all 0.3s ease;
    }

    .wedding-section:hover {
      box-shadow: 0 10px 30px rgba(212, 175, 55, 0.2);
    }

    .wedding-title {
      color: #8B4513 !important;
      font-size: ${isMobile ? '2rem' : '2.8rem'} !important;
      font-weight: 300 !important;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: ${isMobile ? '2rem' : '3rem'} !important;
      animation: slideInDown 1s ease;
      text-align: center;
      width: 100%;
    }

    .wedding-title span {
      color: #D4AF37;
      font-weight: 600;
      display: block;
      font-size: ${isMobile ? '1rem' : '1.2rem'};
      letter-spacing: 4px;
      margin-top: 0.5rem;
      animation: glow 2s infinite;
    }

    .wedding-grid {
      display: grid;
      grid-template-columns: ${isMobile ? '1fr' : 'repeat(3, 1fr)'};
      gap: ${isMobile ? '1.5rem' : '2rem'};
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 ${isMobile ? '0.5rem' : '1rem'};
    }

    .wedding-card {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      background: #FFFFFF;
      box-shadow: 0 10px 30px rgba(139, 69, 19, 0.1);
      transition: all 0.4s ease;
      animation: slideInUp 0.8s ease;
      animation-fill-mode: both;
      opacity: 1;
    }

    .wedding-card:nth-child(1) { animation-delay: 0.1s; }
    .wedding-card:nth-child(2) { animation-delay: 0.2s; }
    .wedding-card:nth-child(3) { animation-delay: 0.3s; }
    .wedding-card:nth-child(4) { animation-delay: 0.4s; }
    .wedding-card:nth-child(5) { animation-delay: 0.5s; }
    .wedding-card:nth-child(6) { animation-delay: 0.6s; }

    .wedding-card:hover {
      transform: translateY(-10px) scale(1.02);
      box-shadow: 0 20px 40px rgba(212, 175, 55, 0.3);
    }

    .wedding-image-container {
      position: relative;
      overflow: hidden;
      aspect-ratio: ${isMobile ? '1/1' : '3/4'};
    }

    .wedding-image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.8s ease;
    }

    .wedding-card:hover .wedding-image-container img {
      transform: scale(1.08);
    }

    .wedding-badge {
      position: absolute;
      top: ${isMobile ? '0.5rem' : '1rem'};
      right: ${isMobile ? '0.5rem' : '1rem'};
      background: rgba(212, 175, 55, 0.95);
      color: #FFFFFF;
      padding: ${isMobile ? '0.3rem 1rem' : '0.5rem 1.2rem'};
      border-radius: 30px;
      font-size: ${isMobile ? '0.7rem' : '0.8rem'};
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      z-index: 2;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      animation: pulse 2s infinite;
    }

    .wedding-overlay {
      padding: ${isMobile ? '1rem' : '1.5rem'};
      background: #FFFFFF;
    }

    .wedding-overlay h3 {
      color: #8B4513;
      font-size: ${isMobile ? '1.1rem' : '1.3rem'};
      font-weight: 600;
      margin-bottom: 0.5rem;
      line-height: 1.4;
    }

    .wedding-overlay .price {
      color: #D4AF37;
      font-size: ${isMobile ? '1.2rem' : '1.4rem'};
      font-weight: 700;
      margin-bottom: 0.5rem;
      animation: glow 2s infinite;
    }

    .wedding-overlay .category {
      color: #666;
      font-size: ${isMobile ? '0.8rem' : '0.9rem'};
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .wedding-footer {
      text-align: center;
      margin-top: ${isMobile ? '2rem' : '3rem'};
      animation: slideInUp 1s ease;
      animation-delay: 0.7s;
      animation-fill-mode: both;
    }

    .view-all-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.8rem;
      background: transparent;
      color: #8B4513;
      border: 2px solid #D4AF37;
      padding: ${isMobile ? '0.6rem 1.5rem' : '0.8rem 2.5rem'};
      border-radius: 40px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s ease;
      font-size: ${isMobile ? '0.9rem' : '1rem'};
    }

    .view-all-btn:hover {
      background: #D4AF37;
      color: #FFFFFF;
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 10px 25px rgba(212, 175, 55, 0.3);
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body {
      overflow-x: hidden;
      width: 100%;
      scroll-behavior: smooth;
    }

    .hero-slide {
      animation: slideInUp 0.8s ease;
    }

    .section-title {
      position: relative;
      overflow: hidden;
    }

    .section-title::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 100px;
      height: 3px;
      background: linear-gradient(90deg, #8B4513, #D4AF37);
      animation: wave 2s infinite;
    }

    .explore-btn:hover {
      background: #6B3410;
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 8px 20px rgba(139, 69, 19, 0.4);
    }

    .nav-button:hover {
      background: rgba(139, 69, 19, 1);
      transform: translateY(-50%) scale(1.1);
      box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    }

    /* 1. Festival Offers - Floating Animation */
    .festival-card {
      animation: float 3s ease-in-out infinite;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .festival-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: 0.5s;
    }

    .festival-card:hover::before {
      left: 100%;
    }

    .festival-card:hover {
      transform: translateY(-10px) scale(1.02);
      box-shadow: 0 15px 30px rgba(0,0,0,0.3);
    }

    /* 2. Winter Collection - Snowfall Effect */
    .winter-section {
      position: relative;
      overflow: hidden;
    }

    .winter-section::before {
      content: '❄';
      position: absolute;
      color: #4A90E2;
      font-size: 20px;
      animation: snowfall 10s linear infinite;
      opacity: 0.7;
      pointer-events: none;
    }

    .winter-card {
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;
      border: 1px solid rgba(74, 144, 226, 0.2);
    }

    .winter-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 30px rgba(74, 144, 226, 0.3);
      border-color: #4A90E2;
    }

    /* 3. Hot Deals - Pulse & Shimmer */
    .hot-deals-card {
      background: linear-gradient(135deg, #FF6B6B, #FF8E53, #FF6B6B);
      background-size: 200% auto;
      animation: pulse 2s infinite, shimmer 3s infinite linear;
      position: relative;
      overflow: hidden;
    }

    .hot-deals-card::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
      transform: rotate(45deg);
      transition: 0.5s;
    }

    .hot-deals-card:hover {
      animation: none;
      transform: scale(1.05);
    }

    .hot-deals-card:hover::before {
      left: 50%;
      top: 50%;
    }

    /* 4. Fresh Arrivals - Slide-in from right */
    .fresh-arrivals-card {
      animation: slideInRight 0.8s ease forwards;
      opacity: 0;
      animation-delay: var(--delay);
      transition: all 0.3s ease;
    }

    .fresh-arrivals-card:hover {
      transform: translateX(10px);
      box-shadow: 0 10px 25px rgba(56, 161, 105, 0.3);
    }

    /* 5. Saree Collection - Parallax Hover */
    .saree-card {
      transition: all 0.5s ease;
      position: relative;
      overflow: hidden;
    }

    .saree-card:hover {
      transform: perspective(1000px) rotateX(5deg) rotateY(5deg);
      box-shadow: 20px 20px 40px rgba(0,0,0,0.3);
    }

    .saree-card:hover img {
      transform: scale(1.1);
    }

    /* 6. Kids Collection - Bounce Animation */
    .kids-card {
      animation: bounce 2s infinite;
      animation-delay: var(--delay);
      transition: all 0.3s ease;
      background: linear-gradient(135deg, #FFB6C1, #FFE4E1);
    }

    .kids-card:hover {
      animation: none;
      transform: scale(1.05) rotate(2deg);
    }

    /* 7. Men's Collection - 3D Flip */
    .mens-card {
      transition: transform 0.6s;
      transform-style: preserve-3d;
      position: relative;
    }

    .mens-card:hover {
      transform: rotateY(180deg);
    }

    .mens-card-front, .mens-card-back {
      position: absolute;
      width: 100%;
      height: 100%;
      backface-visibility: hidden;
      border-radius: 12px;
      overflow: hidden;
    }

    .mens-card-back {
      background: linear-gradient(135deg, #8B4513, #D4AF37);
      color: white;
      transform: rotateY(180deg);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 1rem;
      text-align: center;
    }

    /* 8. Textiles Collection - Wave Animation */
    .textiles-card {
      animation: wave 3s infinite;
      transition: all 0.3s ease;
      background: linear-gradient(135deg, #FAF3E0, #FFF8DC);
    }

    .textiles-card:hover {
      animation: none;
      transform: translateY(-8px);
      box-shadow: 0 10px 25px rgba(139, 69, 19, 0.2);
    }

    /* Mobile Optimizations - All effects work on mobile */
    @media (max-width: 768px) {
      .section-title {
        font-size: 1.5rem !important;
      }
      
      .category-title {
        font-size: 1.2rem !important;
      }
      
      .wedding-title {
        font-size: 2rem !important;
      }
      
      .wedding-title span {
        font-size: 1rem !important;
      }
      
      .festival-card {
        animation: float 3s ease-in-out infinite;
      }
      
      .festival-card:hover {
        transform: translateY(-5px) scale(1.02);
      }
      
      .winter-section::before {
        font-size: 15px;
      }
      
      .winter-card:hover {
        transform: translateY(-4px);
      }
      
      .hot-deals-card {
        animation: pulse 2s infinite, shimmer 3s infinite linear;
      }
      
      .hot-deals-card:hover {
        transform: scale(1.03);
      }
      
      .fresh-arrivals-card {
        animation: slideInRight 0.8s ease forwards;
      }
      
      .saree-card:hover {
        transform: perspective(500px) rotateX(3deg) rotateY(3deg);
      }
      
      .kids-card {
        animation: bounce 2s infinite;
      }
      
      .mens-card:hover {
        transform: rotateY(180deg);
      }
      
      .textiles-card {
        animation: wave 3s infinite;
      }
      
      .textiles-card:hover {
        transform: translateY(-4px);
      }
      
      .wedding-card {
        animation: slideInUp 0.8s ease;
        animation-fill-mode: both;
      }
      
      .wedding-card:hover {
        transform: translateY(-5px) scale(1.02);
      }
      
      .wedding-badge {
        animation: pulse 2s infinite;
      }
      
      .wedding-overlay .price {
        animation: glow 2s infinite;
      }
      
      .view-all-btn:hover {
        transform: translateY(-2px) scale(1.05);
      }
    }

    @media (max-width: 480px) {
      .section {
        padding: 1.5rem 1rem !important;
      }
      
      .festival-card {
        animation: float 2.5s ease-in-out infinite;
      }
      
      .kids-card {
        animation: bounce 1.8s infinite;
      }
      
      .textiles-card {
        animation: wave 2.5s infinite;
      }
    }

    /* Touch device optimizations - Keep effects but reduce intensity */
    @media (hover: none) {
      .explore-btn:hover,
      .nav-button:hover {
        transform: none !important;
      }
      
      .festival-card,
      .winter-card,
      .hot-deals-card,
      .fresh-arrivals-card,
      .saree-card,
      .kids-card,
      .mens-card,
      .textiles-card,
      .wedding-card {
        animation: all effects continue on mobile !important;
      }
      
      .festival-card:hover,
      .winter-card:hover,
      .hot-deals-card:hover,
      .fresh-arrivals-card:hover,
      .saree-card:hover,
      .kids-card:hover,
      .mens-card:hover,
      .textiles-card:hover,
      .wedding-card:hover {
        transform: none !important;
      }
      
      .festival-card {
        animation: float 3s ease-in-out infinite !important;
      }
      
      .kids-card {
        animation: bounce 2s infinite !important;
      }
      
      .textiles-card {
        animation: wave 3s infinite !important;
      }
      
      .hot-deals-card {
        animation: pulse 2s infinite, shimmer 3s infinite linear !important;
      }
      
      .wedding-badge {
        animation: pulse 2s infinite !important;
      }
      
      .wedding-overlay .price {
        animation: glow 2s infinite !important;
      }
    }

    /* Snowfall animation elements */
    .snowflake {
      position: absolute;
      color: #4A90E2;
      font-size: 20px;
      opacity: 0.7;
      pointer-events: none;
      z-index: 1;
    }
  `;

  const renderSnowflakes = () => {
    return Array.from({ length: isMobile ? 10 : 20 }).map((_, i) => (
      <div 
        key={i}
        className="snowflake"
        style={{
          left: `${Math.random() * 100}%`,
          animation: `snowfall ${10 + Math.random() * 10}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
          fontSize: `${(isMobile ? 8 : 10) + Math.random() * (isMobile ? 10 : 20)}px`,
          opacity: 0.3 + Math.random() * 0.4,
        }}
      >
        ❄
      </div>
    ));
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        fontSize: '1.5rem',
        color: '#8B4513',
        backgroundColor: '#FFF8DC'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <>
      <style>{mediaStyles}</style>
      <div style={{ overflowX: 'hidden', width: '100%', position: 'relative' }}>
        
        {/* Hero Slider */}
        <div style={styles.sliderContainer}>
          {heroSlides.map((slide, index) => (
            <div key={slide._id || index} style={styles.slide(index)} className="hero-slide">
              {slide.image && (
                <CloudinaryImage 
                  src={slide.image}
                  alt={slide.title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: -1
                  }}
                  width={isMobile ? 768 : 1920}
                  height={isMobile ? 500 : 600}
                />
              )}
              <div style={styles.slideContent}>
                <h1 style={styles.slideTitle}>{slide.title}</h1>
                <p style={styles.slideSubtitle}>{slide.subtitle}</p>
                <Link to={slide.buttonLink || "/contact"} className="explore-btn" style={styles.exploreButton}>
                  {slide.buttonText || "Shop Now"} <ArrowRight size={isMobile ? 16 : 20} />
                </Link>
              </div>
            </div>
          ))}

          <button
            className="nav-button"
            style={{ ...styles.navButton, left: '1rem' }}
            onClick={prevSlide}
          >
            <ChevronLeft />
          </button>

          <button
            className="nav-button"
            style={{ ...styles.navButton, right: '1rem' }}
            onClick={nextSlide}
          >
            <ChevronRight />
          </button>

          <div style={styles.dotsContainer}>
            {heroSlides.map((_, index) => (
              <button
                key={index}
                style={styles.dot(index)}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>

        {/* 1. Festival Offers - Floating Cards */}
        {festivalOffers.length > 0 && (
          <section 
            ref={el => sectionsRef.current[0] = el}
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #FFF9F0 0%, #FFEEDD 100%)',
              position: 'relative',
            }}
          >
            <h2 className="section-title" style={styles.sectionTitle}>Festival Special Offers</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
              gap: isMobile ? '1.5rem' : '2rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {festivalOffers.map((offer, index) => (
                <div 
                  key={offer._id || index}
                  className="festival-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    padding: isMobile ? '1.5rem' : '2rem',
                    textAlign: 'center',
                    animationDelay: `${index * 0.2}s`,
                    border: `2px solid ${index === 0 ? '#FF6B35' : index === 1 ? '#228B22' : '#1E90FF'}40`,
                  }}
                >
                  <CloudinaryImage 
                    src={offer.image}
                    alt={offer.name}
                    style={{ 
                      width: '100%', 
                      height: isMobile ? '150px' : '200px', 
                      objectFit: 'cover',
                      borderRadius: '12px',
                      marginBottom: '1rem'
                    }}
                    width={isMobile ? 300 : 400}
                    height={isMobile ? 150 : 200}
                  />
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    {index === 0 && <Sparkles size={isMobile ? 16 : 20} />}
                    {index === 1 && <Gift size={isMobile ? 16 : 20} />}
                    {index === 2 && <ShoppingBag size={isMobile ? 16 : 20} />}
                    <h3 style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 'bold', color: index === 0 ? '#FF6B35' : index === 1 ? '#228B22' : '#1E90FF' }}>
                      {offer.name?.includes('Diwali') ? 'Diwali Special' : 
                       offer.name?.includes('Christmas') ? 'Christmas Sale' : 'New Year'}
                    </h3>
                  </div>
                  <p style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 'bold', color: '#8B4513' }}>
                    {offer.discountPercentage ? `${offer.discountPercentage}% OFF` : '50% OFF'}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. Wedding Collection - Clean & Elegant with Effects */}
        {weddingCollection.length > 0 && (
          <section 
            ref={el => sectionsRef.current[1] = el}
            className="wedding-section"
            style={{ ...styles.section }}
          >
            <h2 className="section-title wedding-title" style={styles.sectionTitle}>
              Wedding Collection
              <span>Timeless Elegance</span>
            </h2>
            
            <div className="wedding-grid">
              {weddingCollection.slice(0, 6).map((item, index) => (
                <div 
                  key={item._id || index}
                  className="wedding-card"
                >
                  <div className="wedding-image-container">
                    <div className="wedding-badge">
                      {index === 0 ? 'Featured' : 
                       index === 1 ? 'New' : 
                       index === 2 ? 'Premium' : 
                       index === 3 ? 'Exclusive' : 
                       index === 4 ? 'Limited' : 'Best Seller'}
                    </div>
                    <CloudinaryImage 
                      src={item.image}
                      alt={item.name}
                      width={isMobile ? 300 : 400}
                      height={isMobile ? 300 : 533}
                    />
                  </div>
                  <div className="wedding-overlay">
                    <h3>{item.name}</h3>
                    <div className="price">₹{item.price?.toLocaleString()}</div>
                    <div className="category">{item.subCategory || 'Bridal Collection'}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="wedding-footer">
              <Link 
                to="/women" 
                className="view-all-btn"
              >
                View All Wedding Collection <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        )}

        {/* 3. Winter Collection - Snowfall Effect */}
        {winterCollection.length > 0 && (
          <section 
            ref={el => sectionsRef.current[2] = el}
            className="winter-section"
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #F0F8FF 0%, #E6F7FF 100%)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {renderSnowflakes()}
            <div style={styles.categoryHeader}>
              <h3 style={styles.categoryTitle}>
                <Snowflake size={isMobile ? 20 : 24} /> Winter Collection
              </h3>
              <Link to="/mens-wear" className="explore-btn" style={styles.exploreButton}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '1rem' : '1.5rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {winterCollection.slice(0, 4).map((item, index) => (
                <div 
                  key={item._id || index}
                  className="winter-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(74, 144, 226, 0.2)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <CloudinaryImage 
                    src={item.image}
                    alt={item.name}
                    style={{ 
                      width: '100%', 
                      height: isMobile ? '150px' : '180px', 
                      objectFit: 'cover'
                    }}
                    width={isMobile ? 300 : 400}
                    height={isMobile ? 150 : 180}
                  />
                  <div style={{ padding: isMobile ? '0.8rem' : '1rem' }}>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>{item.name}</h4>
                    <p style={{ color: '#8B4513', fontWeight: 'bold', marginBottom: '0.5rem' }}>₹{item.price?.toLocaleString()}</p>
                    <span style={{
                      display: 'inline-block',
                      background: '#4A90E2',
                      color: '#FFFFFF',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '12px',
                      fontSize: isMobile ? '0.7rem' : '0.8rem'
                    }}>
                      {item.material || 'Warm'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Hot Deals - Pulse Animation */}
        {hotDeals.length > 0 && (
          <section 
            ref={el => sectionsRef.current[3] = el}
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #FFF0F0 0%, #FFE6E6 100%)',
            }}
          >
            <div style={styles.categoryHeader}>
              <h3 style={styles.categoryTitle}>
                <Flame size={isMobile ? 20 : 24} /> Hot Deals
              </h3>
              <Link to="/deals" className="explore-btn" style={styles.exploreButton}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
              gap: isMobile ? '1.5rem' : '2rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {hotDeals.slice(0, 3).map((deal, index) => (
                <div 
                  key={deal._id || index}
                  className="hot-deals-card"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
                    borderRadius: '16px',
                    padding: isMobile ? '1.5rem' : '2rem',
                    color: '#FFFFFF',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: isMobile ? '0.5rem' : '1rem',
                    right: isMobile ? '0.5rem' : '1rem',
                    background: 'rgba(0,0,0,0.3)',
                    padding: isMobile ? '0.3rem 0.8rem' : '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: isMobile ? '0.8rem' : '0.9rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}>
                    <Clock size={isMobile ? 10 : 12} /> 02:15:30
                  </div>
                  <CloudinaryImage 
                    src={deal.image}
                    alt={deal.name}
                    style={{ 
                      width: '100%', 
                      height: isMobile ? '120px' : '150px', 
                      objectFit: 'cover',
                      borderRadius: '8px',
                      marginBottom: '1rem'
                    }}
                    width={isMobile ? 300 : 400}
                    height={isMobile ? 120 : 150}
                  />
                  <h3 style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                    {deal.name}
                  </h3>
                  <p style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                    {deal.discountPercentage ? `${deal.discountPercentage}% OFF` : '50% OFF'}
                  </p>
                  <p style={{ textDecoration: 'line-through', opacity: 0.8, marginBottom: '0.5rem' }}>
                    ₹{(deal.price * 1.5)?.toFixed(0)}
                  </p>
                  <span style={{
                    display: 'inline-block',
                    background: 'rgba(255, 255, 255, 0.3)',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '12px',
                    fontSize: isMobile ? '0.8rem' : '0.9rem',
                  }}>
                    {index === 0 ? '🔥 Limited' : index === 1 ? '⭐ Exclusive' : '⚡ Hot'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. Fresh Arrivals - Slide-in from right */}
        {freshArrivals.length > 0 && (
          <section 
            ref={el => sectionsRef.current[4] = el}
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #F0FFF4 0%, #E6FFFA 100%)',
            }}
          >
            <div style={styles.categoryHeader}>
              <h3 style={styles.categoryTitle}>
                <Sparkles size={isMobile ? 20 : 24} /> Fresh Arrivals
              </h3>
              <Link to="/new" className="explore-btn" style={styles.exploreButton}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '1rem' : '1.5rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {freshArrivals.slice(0, 4).map((item, index) => (
                <div 
                  key={item._id || index}
                  className="fresh-arrivals-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    position: 'relative',
                    animationDelay: getAnimationDelay(index),
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: '0.5rem',
                    left: '0.5rem',
                    background: '#38A169',
                    color: '#FFFFFF',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '4px',
                    fontSize: isMobile ? '0.7rem' : '0.8rem',
                    fontWeight: 'bold',
                    zIndex: 2,
                  }}>
                    NEW
                  </div>
                  <CloudinaryImage 
                    src={item.image}
                    alt={item.name}
                    style={{ 
                      width: '100%', 
                      height: isMobile ? '150px' : '180px', 
                      objectFit: 'cover'
                    }}
                    width={isMobile ? 300 : 400}
                    height={isMobile ? 150 : 180}
                  />
                  <div style={{ padding: isMobile ? '0.8rem' : '1rem' }}>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>{item.name}</h4>
                    <p style={{ color: '#8B4513', fontWeight: 'bold' }}>₹{item.price?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Saree Collection - Parallax Effect */}
        {sareeCollection.length > 0 && (
          <section 
            ref={el => sectionsRef.current[5] = el}
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #FFF9F0 0%, #FFEEDD 100%)',
            }}
          >
            <div style={styles.categoryHeader}>
              <h3 style={styles.categoryTitle}>Women's Saree Collection</h3>
              <Link to="/womens-wear" className="explore-btn" style={styles.exploreButton}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '1rem' : '1.5rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {sareeCollection.slice(0, 4).map((saree, index) => (
                <div 
                  key={saree._id || index}
                  className="saree-card"
                  style={{
                    position: 'relative',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    height: isMobile ? '200px' : '300px',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                  }}
                >
                  <CloudinaryImage 
                    src={saree.image}
                    alt={saree.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    width={isMobile ? 300 : 400}
                    height={isMobile ? 200 : 300}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                    padding: isMobile ? '1rem' : '1.5rem',
                    color: '#FFFFFF',
                  }}>
                    <h4 style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                      {saree.name}
                    </h4>
                    <p style={{ fontSize: isMobile ? '0.9rem' : '1rem', fontWeight: 'bold', color: '#FFD700', marginBottom: '0.5rem' }}>
                      ₹{saree.price?.toLocaleString()}
                    </p>
                    <span style={{
                      display: 'inline-block',
                      background: 'rgba(255, 255, 255, 0.2)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '12px',
                      fontSize: isMobile ? '0.8rem' : '0.9rem',
                    }}>
                      {saree.material || 'Traditional'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 7. Kids Collection - Bounce Animation */}
        {kidsCollection.length > 0 && (
          <section 
            ref={el => sectionsRef.current[6] = el}
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #FFF0F5 0%, #FFE6EE 100%)',
            }}
          >
            <div style={styles.categoryHeader}>
              <h3 style={styles.categoryTitle}>
                <Baby size={isMobile ? 20 : 24} /> Kids Collection
              </h3>
              <Link to="/kids-wear" className="explore-btn" style={styles.exploreButton}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '1rem' : '1.5rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {kidsCollection.slice(0, 4).map((item, index) => (
                <div 
                  key={item._id || index}
                  className="kids-card"
                  style={{
                    background: 'linear-gradient(135deg, #FFB6C1, #FFE4E1)',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                    animationDelay: getAnimationDelay(index),
                  }}
                >
                  <CloudinaryImage 
                    src={item.image}
                    alt={item.name}
                    style={{ 
                      width: '100%', 
                      height: isMobile ? '150px' : '180px', 
                      objectFit: 'cover'
                    }}
                    width={isMobile ? 300 : 400}
                    height={isMobile ? 150 : 180}
                  />
                  <div style={{ padding: isMobile ? '0.8rem' : '1rem' }}>
                    <h4 style={{ fontWeight: 'bold', fontSize: isMobile ? '1rem' : '1.1rem', marginBottom: '0.5rem' }}>
                      {item.name}
                    </h4>
                    <p style={{ color: '#8B4513', fontWeight: 'bold', fontSize: isMobile ? '0.9rem' : '1rem', marginBottom: '0.5rem' }}>
                      ₹{item.price?.toLocaleString()}
                    </p>
                    <span style={{
                      display: 'inline-block',
                      background: 'rgba(255, 182, 193, 0.3)',
                      color: '#8B4513',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '12px',
                      fontSize: isMobile ? '0.8rem' : '0.9rem'
                    }}>
                      Age: {item.ageGroup || '2-8 Years'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 8. Men's Collection - 3D Flip Cards */}
        {mensCollection.length > 0 && (
          <section 
            ref={el => sectionsRef.current[7] = el}
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #F0F8FF 0%, #E6F7FF 100%)',
            }}
          >
            <div style={styles.categoryHeader}>
              <h3 style={styles.categoryTitle}>
                <Shirt size={isMobile ? 20 : 24} /> Men's Collection
              </h3>
              <Link to="/mens-wear" className="explore-btn" style={styles.exploreButton}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '1rem' : '1.5rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {mensCollection.slice(0, 4).map((item, index) => (
                <div 
                  key={item._id || index}
                  className="mens-card"
                  style={{
                    height: isMobile ? '200px' : '300px',
                    perspective: '1000px',
                  }}
                >
                  <div className="mens-card-front" style={{
                    background: '#FFFFFF',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}>
                    <CloudinaryImage 
                      src={item.image}
                      alt={item.name}
                      style={{ 
                        width: '100%', 
                        height: isMobile ? '65%' : '70%', 
                        objectFit: 'cover'
                      }}
                      width={isMobile ? 300 : 400}
                      height={isMobile ? 130 : 210}
                    />
                    <div style={{ padding: isMobile ? '0.5rem' : '1rem' }}>
                      <h4 style={{ fontWeight: 'bold', marginBottom: '0.3rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>{item.name}</h4>
                      <p style={{ color: '#8B4513', fontWeight: 'bold' }}>₹{item.price?.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="mens-card-back">
                    <h4 style={{ fontWeight: 'bold', marginBottom: isMobile ? '0.5rem' : '1rem', fontSize: isMobile ? '0.9rem' : '1.1rem' }}>{item.name}</h4>
                    <p style={{ marginBottom: '0.5rem' }}>₹{item.price?.toLocaleString()}</p>
                    <span style={{
                      display: 'inline-block',
                      background: 'rgba(255, 255, 255, 0.3)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '12px',
                      fontSize: isMobile ? '0.7rem' : '0.9rem',
                      marginBottom: '0.5rem'
                    }}>
                      {item.subCategory || 'Casual'}
                    </span>
                    <button style={{
                      background: '#FFFFFF',
                      color: '#8B4513',
                      border: 'none',
                      padding: isMobile ? '0.3rem 0.8rem' : '0.5rem 1rem',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontSize: isMobile ? '0.7rem' : '0.9rem',
                    }}>
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 9. Premium Textiles - Wave Animation */}
        {textilesCollection.length > 0 && (
          <section 
            ref={el => sectionsRef.current[8] = el}
            style={{ 
              ...styles.section, 
              background: 'linear-gradient(135deg, #FAF3E0 0%, #FFF8DC 100%)',
            }}
          >
            <div style={styles.categoryHeader}>
              <h3 style={styles.categoryTitle}>
                <Scissors size={isMobile ? 20 : 24} /> Premium Textiles
              </h3>
              <Link to="/textiles" className="explore-btn" style={styles.exploreButton}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '1rem' : '1.5rem',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 1rem',
            }}>
              {textilesCollection.slice(0, 4).map((textile, index) => (
                <div 
                  key={textile._id || index}
                  className="textiles-card"
                  style={{
                    background: 'linear-gradient(135deg, #FAF3E0, #FFF8DC)',
                    borderRadius: '16px',
                    padding: isMobile ? '1rem' : '1.5rem',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: isMobile ? '0.5rem' : '1rem',
                    animationDelay: getAnimationDelay(index),
                  }}
                >
                  <CloudinaryImage 
                    src={textile.image}
                    alt={textile.name}
                    style={{ 
                      width: '100%', 
                      height: isMobile ? '120px' : '150px', 
                      objectFit: 'cover',
                      borderRadius: '8px',
                    }}
                    width={isMobile ? 300 : 400}
                    height={isMobile ? 120 : 150}
                  />
                  <h4 style={{ fontWeight: 'bold', fontSize: isMobile ? '1rem' : '1.2rem', color: '#8B4513', textAlign: 'center' }}>
                    {textile.name}
                  </h4>
                  <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                    ₹{textile.price?.toLocaleString()}{textile.subCategory === 'luxury' ? '/m' : ''}
                  </p>
                  <span style={{
                    display: 'inline-block',
                    background: '#8B4513',
                    color: '#FFFFFF',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '12px',
                    fontSize: isMobile ? '0.8rem' : '0.9rem'
                  }}>
                    {textile.material || 'Premium'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </>
  );
}

export default Home;