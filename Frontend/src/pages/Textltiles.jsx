import { useState, useEffect, useRef } from 'react';
import { Filter, ChevronDown, ChevronUp, MessageCircle, X } from 'lucide-react';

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

function Textiles() {
  const [products, setProducts] = useState([]);
  const [luxuryCollection, setLuxuryCollection] = useState([]);
  const [traditionalCollection, setTraditionalCollection] = useState([]);
  const [designerCollection, setDesignerCollection] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState(50000);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [expandedFilters, setExpandedFilters] = useState({
    category: true,
    price: true,
    material: true
  });
  
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showFilters, setShowFilters] = useState(!isMobile);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [productsLoaded, setProductsLoaded] = useState(false);
  
  const luxuryFabricsContainerRef = useRef(null);
  const traditionalTextilesContainerRef = useRef(null);
  const designerCollectionContainerRef = useRef(null);
  const popupRef = useRef(null);

  // Fetch products from backend
  useEffect(() => {
    fetchProducts();
    fetchCollections();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/products?category=textiles`);
      const data = await response.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCollections = async () => {
    try {
      // Fetch luxury fabrics collection
      const luxuryRes = await fetch(`${API_URL}/api/products?category=textiles&subCategory=luxury&limit=6`);
      const luxuryData = await luxuryRes.json();
      if (luxuryData.success) setLuxuryCollection(luxuryData.products);

      // Fetch traditional textiles collection
      const traditionalRes = await fetch(`${API_URL}/api/products?category=textiles&subCategory=traditional&limit=6`);
      const traditionalData = await traditionalRes.json();
      if (traditionalData.success) setTraditionalCollection(traditionalData.products);

      // Fetch designer collection
      const designerRes = await fetch(`${API_URL}/api/products?category=textiles&subCategory=designer&limit=6`);
      const designerData = await designerRes.json();
      if (designerData.success) setDesignerCollection(designerData.products);
    } catch (error) {
      console.error('Error fetching collections:', error);
    }
  };

  // Close popup function
  const closePopup = () => {
    setShowPopup(false);
    setSelectedProduct(null);
  };

  // Handle body overflow when popup is open/closed
  useEffect(() => {
    if (showPopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showPopup]);

  // Handle mobile responsiveness
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setShowFilters(!mobile);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Trigger product entrance animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setProductsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target) && showPopup) {
        closePopup();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showPopup]);

  // Duplicate arrays for seamless loop
  const createSeamlessArray = (array, duplicates = 3) => {
    if (!array || array.length === 0) return [];
    const result = [];
    for (let i = 0; i < duplicates; i++) {
      result.push(...array);
    }
    return result;
  };

  // Create seamless arrays for collections
  const luxurySeamless = createSeamlessArray(luxuryCollection);
  const traditionalSeamless = createSeamlessArray(traditionalCollection);
  const designerSeamless = createSeamlessArray(designerCollection);

  // All products combined for filtering
  const allProducts = products;

  // Available materials (extract unique materials from products)
  const materialOptions = ['silk', 'cotton', 'linen', 'wool', 'velvet', 'brocade', 'khadi', 'ikat', 'denim', 'chiffon', 'satin', 'embroidery'];

  // Filter products
  const filteredProducts = allProducts.filter(product => {
    if (selectedCategory !== 'all' && product.subCategory !== selectedCategory) {
      return false;
    }
    if (product.price > priceRange) {
      return false;
    }
    if (selectedMaterials.length > 0) {
      if (!selectedMaterials.includes(product.material)) return false;
    }
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // Toggle filter section
  const toggleFilter = (filterName) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  // Toggle material selection
  const toggleMaterial = (material) => {
    setSelectedMaterials(prev => 
      prev.includes(material) 
        ? prev.filter(m => m !== material)
        : [...prev, material]
    );
  };

  // Handle enquire now click - Open WhatsApp
  const handleEnquireNow = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    const phoneNumber = '9642387143';
    const message = `Hello! I'm interested in ${product.name} (Price: ₹${product.price}). Please provide more details.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Handle product image click - Open popup
  const handleProductImageClick = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedProduct(product);
    setShowPopup(true);
  };

  // Seamless animation for flowing sections
  useEffect(() => {
    const createSeamlessAnimation = (ref, itemWidth, collection) => {
      if (!ref.current || !collection || collection.length === 0) return () => {};
      
      const container = ref.current;
      const track = container.querySelector('.flowing-track');
      if (!track) return () => {};
      
      let animationFrame;
      let position = 0;
      const speed = isMobile ? 0.5 : 0.8;
      
      const animate = () => {
        position += speed;
        if (position >= itemWidth * (collection.length / 3)) {
          position = 0;
        }
        
        track.style.transform = `translateX(-${position}px)`;
        animationFrame = requestAnimationFrame(animate);
      };
      
      const startDelay = setTimeout(() => {
        animationFrame = requestAnimationFrame(animate);
      }, 100);
      
      return () => {
        clearTimeout(startDelay);
        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
        }
      };
    };

    const itemWidth = isMobile ? 180 : 250;
    const cleanupLuxury = createSeamlessAnimation(luxuryFabricsContainerRef, itemWidth, luxurySeamless);
    const cleanupTraditional = createSeamlessAnimation(traditionalTextilesContainerRef, itemWidth, traditionalSeamless);
    const cleanupDesigner = createSeamlessAnimation(designerCollectionContainerRef, itemWidth, designerSeamless);

    return () => {
      cleanupLuxury();
      cleanupTraditional();
      cleanupDesigner();
    };
  }, [isMobile, luxurySeamless, traditionalSeamless, designerSeamless]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh',
        fontSize: '1.2rem',
        color: '#8B4513'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Mobile Filter Toggle Button */}
      {isMobile && (
        <button 
          onClick={() => setShowFilters(!showFilters)}
          style={styles.mobileFilterButton}
        >
          <Filter size={20} />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      )}

      <div style={styles.contentWrapper}>
        {/* Left Sidebar - Filters */}
        {(showFilters || !isMobile) && (
          <div style={styles.leftSidebar}>
            <div style={styles.filterHeader}>
              <Filter size={20} color="#8B4513" />
              <h3 style={styles.filterTitle}>Filters</h3>
              {isMobile && (
                <button 
                  onClick={() => setShowFilters(false)}
                  style={styles.closeFiltersButton}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div style={styles.filterSection}>
              <div style={styles.filterHeaderRow} onClick={() => toggleFilter('category')}>
                <h4 style={styles.filterSubtitle}>
                  Category
                </h4>
                {expandedFilters.category ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>
              {expandedFilters.category && (
                <div style={styles.filterOptions}>
                  <button 
                    style={styles.categoryButton(selectedCategory === 'all')}
                    onClick={() => setSelectedCategory('all')}
                  >
                    All Fabrics
                  </button>
                  <button 
                    style={styles.categoryButton(selectedCategory === 'luxury')}
                    onClick={() => setSelectedCategory('luxury')}
                  >
                    Luxury Fabrics
                  </button>
                  <button 
                    style={styles.categoryButton(selectedCategory === 'traditional')}
                    onClick={() => setSelectedCategory('traditional')}
                  >
                    Traditional Textiles
                  </button>
                  <button 
                    style={styles.categoryButton(selectedCategory === 'designer')}
                    onClick={() => setSelectedCategory('designer')}
                  >
                    Designer Collection
                  </button>
                </div>
              )}
            </div>

            {/* Price Range Filter - Single Slider */}
            <div style={styles.filterSection}>
              <div style={styles.filterHeaderRow} onClick={() => toggleFilter('price')}>
                <h4 style={styles.filterSubtitle}>
                  Price Range
                </h4>
                {expandedFilters.price ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>
              {expandedFilters.price && (
                <div style={styles.priceRangeContainer}>
                  <div style={styles.priceSliderContainer}>
                    <input
                      type="range"
                      min="0"
                      max="50000"
                      step="1000"
                      value={priceRange}
                      onChange={(e) => setPriceRange(parseInt(e.target.value))}
                      style={styles.rangeInput}
                    />
                    <div style={styles.priceDisplay}>
                      <span style={styles.priceLabel}>Max Price:</span>
                      <span style={styles.priceValue}>₹{priceRange.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Material Filter */}
            <div style={styles.filterSection}>
              <div style={styles.filterHeaderRow} onClick={() => toggleFilter('material')}>
                <h4 style={styles.filterSubtitle}>
                  Material
                </h4>
                {expandedFilters.material ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>
              {expandedFilters.material && (
                <div style={styles.materialGrid}>
                  {materialOptions.map((material) => (
                    <button
                      key={material}
                      style={styles.materialButton(selectedMaterials.includes(material))}
                      onClick={() => toggleMaterial(material)}
                    >
                      {material.charAt(0).toUpperCase() + material.slice(1)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              style={styles.clearFiltersButton}
              onClick={() => {
                setSelectedCategory('all');
                setPriceRange(50000);
                setSelectedMaterials([]);
                setSortBy('featured');
              }}
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Right Content - Products */}
        <div style={styles.rightContent}>
          <h1 style={styles.pageTitle}>Premium Textiles Collection</h1>

          {/* Sort Bar */}
          <div style={styles.sortBar}>
            <div style={styles.resultsCount}>
              Showing {sortedProducts.length} products
            </div>
            <div style={styles.sortContainer}>
              <select 
                style={styles.sortSelect} 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Products Grid with Animation */}
          <div style={styles.productGrid}>
            {sortedProducts.length > 0 ? (
              sortedProducts.map((product, index) => (
                <div 
                  key={product._id || index} 
                  style={{
                    ...styles.productCard,
                    opacity: productsLoaded ? 1 : 0,
                    transform: productsLoaded ? 'translateY(0)' : 'translateY(20px)',
                    transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`
                  }}
                >
                  <div 
                    style={styles.productImageWrapper}
                    onClick={(e) => handleProductImageClick(product, e)}
                    className="product-image-hover"
                  >
                    <CloudinaryImage 
                      src={product.image}
                      alt={product.name}
                      style={styles.productImage}
                      width={isMobile ? 300 : 400}
                      height={isMobile ? 180 : 200}
                    />
                    <div style={styles.imageOverlay}>
                      <span style={styles.viewDetailsText}>View Details</span>
                    </div>
                  </div>
                  <div style={styles.productInfo}>
                    <h4 style={styles.productName}>{product.name}</h4>
                    <p style={styles.price}>₹{product.price.toLocaleString()}</p>
                    <div style={styles.specs}>
                      <div style={styles.specItem}>
                        <span style={styles.specLabel}>Material:</span>
                        <span style={styles.specValue}>
                          {product.material ? product.material.charAt(0).toUpperCase() + product.material.slice(1) : 'N/A'}
                        </span>
                      </div>
                      <div style={styles.specItem}>
                        <span style={styles.specLabel}>Width:</span>
                        <span style={styles.specValue}>{product.width || 'N/A'}</span>
                      </div>
                      <div style={styles.specItem}>
                        <span style={styles.specLabel}>Weight:</span>
                        <span style={styles.specValue}>{product.weight || 'N/A'}</span>
                      </div>
                    </div>
                    <button 
                      style={styles.enquireButton}
                      onClick={(e) => handleEnquireNow(product, e)}
                    >
                      <MessageCircle size={16} />
                      Enquire Now
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                No products found
              </div>
            )}
          </div>

          {/* Featured Collections */}
          {luxurySeamless.length > 0 && (
            <div style={styles.categorySection}>
              <div style={styles.categoryHeader}>
                <h3 style={styles.categoryTitle}>Luxury Fabrics</h3>
              </div>
              <div className="flowing-container" ref={luxuryFabricsContainerRef} style={styles.flowingContainer}>
                <div className="flowing-track" style={styles.flowingTrack}>
                  {luxurySeamless.slice(0, 6).map((item, index) => (
                    <div key={item._id || index} style={styles.flowingItem}>
                      <div style={styles.productCard}>
                        <div 
                          style={styles.productImageWrapper}
                          onClick={(e) => handleProductImageClick(item, e)}
                          className="product-image-hover"
                        >
                          <CloudinaryImage 
                            src={item.image}
                            alt={item.name}
                            style={styles.productImage}
                            width={isMobile ? 250 : 300}
                            height={isMobile ? 180 : 200}
                          />
                          <div style={styles.imageOverlay}>
                            <span style={styles.viewDetailsText}>View Details</span>
                          </div>
                        </div>
                        <div style={styles.productInfo}>
                          <h4 style={styles.productName}>{item.name}</h4>
                          <p style={styles.price}>₹{item.price.toLocaleString()}</p>
                          <button 
                            style={styles.enquireButton}
                            onClick={(e) => handleEnquireNow(item, e)}
                          >
                            <MessageCircle size={16} />
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {traditionalSeamless.length > 0 && (
            <div style={styles.categorySection}>
              <div style={styles.categoryHeader}>
                <h3 style={styles.categoryTitle}>Traditional Textiles</h3>
              </div>
              <div className="flowing-container" ref={traditionalTextilesContainerRef} style={styles.flowingContainer}>
                <div className="flowing-track" style={styles.flowingTrack}>
                  {traditionalSeamless.slice(0, 6).map((item, index) => (
                    <div key={item._id || index} style={styles.flowingItem}>
                      <div style={styles.productCard}>
                        <div 
                          style={styles.productImageWrapper}
                          onClick={(e) => handleProductImageClick(item, e)}
                          className="product-image-hover"
                        >
                          <CloudinaryImage 
                            src={item.image}
                            alt={item.name}
                            style={styles.productImage}
                            width={isMobile ? 250 : 300}
                            height={isMobile ? 180 : 200}
                          />
                          <div style={styles.imageOverlay}>
                            <span style={styles.viewDetailsText}>View Details</span>
                          </div>
                        </div>
                        <div style={styles.productInfo}>
                          <h4 style={styles.productName}>{item.name}</h4>
                          <p style={styles.price}>₹{item.price.toLocaleString()}</p>
                          <button 
                            style={styles.enquireButton}
                            onClick={(e) => handleEnquireNow(item, e)}
                          >
                            <MessageCircle size={16} />
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {designerSeamless.length > 0 && (
            <div style={styles.categorySection}>
              <div style={styles.categoryHeader}>
                <h3 style={styles.categoryTitle}>Designer Collection</h3>
              </div>
              <div className="flowing-container" ref={designerCollectionContainerRef} style={styles.flowingContainer}>
                <div className="flowing-track" style={styles.flowingTrack}>
                  {designerSeamless.slice(0, 6).map((item, index) => (
                    <div key={item._id || index} style={styles.flowingItem}>
                      <div style={styles.productCard}>
                        <div 
                          style={styles.productImageWrapper}
                          onClick={(e) => handleProductImageClick(item, e)}
                          className="product-image-hover"
                        >
                          <CloudinaryImage 
                            src={item.image}
                            alt={item.name}
                            style={styles.productImage}
                            width={isMobile ? 250 : 300}
                            height={isMobile ? 180 : 200}
                          />
                          <div style={styles.imageOverlay}>
                            <span style={styles.viewDetailsText}>View Details</span>
                          </div>
                        </div>
                        <div style={styles.productInfo}>
                          <h4 style={styles.productName}>{item.name}</h4>
                          <p style={styles.price}>₹{item.price.toLocaleString()}</p>
                          <button 
                            style={styles.enquireButton}
                            onClick={(e) => handleEnquireNow(item, e)}
                          >
                            <MessageCircle size={16} />
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Details Popup - 100% Mobile Responsive */}
      {showPopup && selectedProduct && (
        <div style={styles.popupOverlay}>
          <div 
            ref={popupRef}
            style={{
              ...styles.popupContainer,
              width: isMobile ? '95%' : '90%',
              maxWidth: isMobile ? '100%' : '900px',
              maxHeight: isMobile ? '95vh' : '90vh',
              margin: isMobile ? '10px' : '0',
            }}
          >
            <button 
              style={{
                ...styles.closePopupButton,
                top: isMobile ? '12px' : '16px',
                right: isMobile ? '12px' : '16px',
                width: isMobile ? '36px' : '40px',
                height: isMobile ? '36px' : '40px',
              }}
              onClick={closePopup}
            >
              <X size={isMobile ? 20 : 24} />
            </button>
            
            <div style={{
              ...styles.popupContent,
              flexDirection: isMobile ? 'column' : 'row',
              height: isMobile ? 'auto' : '100%',
            }}>
              <div style={{
                ...styles.popupImageContainer,
                padding: isMobile ? '12px' : '20px',
                maxHeight: isMobile ? '300px' : 'none',
              }}>
                <CloudinaryImage 
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{
                    ...styles.popupImage,
                    maxHeight: isMobile ? '250px' : '400px',
                  }}
                  width={isMobile ? 400 : 600}
                  height={isMobile ? 250 : 400}
                />
              </div>
              
              <div style={{
                ...styles.popupDetails,
                padding: isMobile ? '20px' : '40px',
                maxHeight: isMobile ? 'calc(95vh - 300px)' : 'none',
                overflowY: 'auto',
              }}>
                <h2 style={{
                  ...styles.popupProductName,
                  fontSize: isMobile ? '22px' : '28px',
                  marginBottom: isMobile ? '16px' : '24px',
                }}>
                  {selectedProduct.name}
                </h2>
                
                <div style={styles.popupInfoSection}>
                  <h4 style={styles.popupSectionTitle}>Price</h4>
                  <p style={{
                    ...styles.popupPrice,
                    fontSize: isMobile ? '26px' : '32px',
                  }}>
                    ₹{selectedProduct.price.toLocaleString()}
                  </p>
                </div>
                
                <div style={styles.popupInfoSection}>
                  <h4 style={styles.popupSectionTitle}>Material</h4>
                  <p style={styles.popupMaterial}>
                    {selectedProduct.material ? selectedProduct.material.charAt(0).toUpperCase() + selectedProduct.material.slice(1) : 'N/A'}
                  </p>
                </div>
                
                <div style={styles.popupInfoSection}>
                  <h4 style={styles.popupSectionTitle}>Specifications</h4>
                  <div style={styles.popupSpecs}>
                    <div style={styles.popupSpecItem}>
                      <span style={styles.popupSpecLabel}>Width:</span>
                      <span style={styles.popupSpecValue}>{selectedProduct.width || 'N/A'}</span>
                    </div>
                    <div style={styles.popupSpecItem}>
                      <span style={styles.popupSpecLabel}>Weight:</span>
                      <span style={styles.popupSpecValue}>{selectedProduct.weight || 'N/A'}</span>
                    </div>
                  </div>
                </div>
                
                <div style={styles.popupInfoSection}>
                  <h4 style={styles.popupSectionTitle}>Description</h4>
                  <p style={{
                    ...styles.popupDescription,
                    fontSize: isMobile ? '14px' : '16px',
                    lineHeight: isMobile ? '1.5' : '1.6',
                  }}>
                    {selectedProduct.description}
                  </p>
                </div>
                
                <div style={styles.popupInfoSection}>
                  <h4 style={styles.popupSectionTitle}>Category</h4>
                  <p style={styles.popupCategory}>
                    {selectedProduct.subCategory === 'luxury' && 'Luxury Fabrics'}
                    {selectedProduct.subCategory === 'traditional' && 'Traditional Textiles'}
                    {selectedProduct.subCategory === 'designer' && 'Designer Collection'}
                  </p>
                </div>
                
                <button 
                  style={{
                    ...styles.popupEnquireButton,
                    padding: isMobile ? '14px' : '18px',
                    fontSize: isMobile ? '16px' : '18px',
                    marginTop: isMobile ? '20px' : '32px',
                  }}
                  onClick={(e) => handleEnquireNow(selectedProduct, e)}
                >
                  <MessageCircle size={isMobile ? 18 : 20} />
                  Enquire Now 
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add CSS for animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes popupFadeIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        .product-image-hover:hover .product-image {
          transform: scale(1.05);
          transition: transform 0.3s ease;
        }
        
        .product-image-hover:hover .image-overlay {
          opacity: 1;
          transition: opacity 0.3s ease;
        }
        
        .popup-animation {
          animation: popupFadeIn 0.3s ease-out;
        }
        
        /* Touch-friendly hover effects for mobile */
        @media (max-width: 768px) {
          .product-image-hover:active .image-overlay {
            opacity: 1;
          }
          
          .product-image-hover:active .product-image {
            transform: scale(1.02);
          }
          
          .popup-container {
            animation: popupFadeIn 0.2s ease-out;
          }
        }
      `}</style>
    </div>
  );
}

// Styles object - keep all your existing styles exactly as they were
const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '1rem',
    minHeight: '100vh',
    backgroundColor: 'white',
  },
  
  mobileFilterButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#8B4513',
    color: '#FFF8DC',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginBottom: '16px',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)',
  },
  
  contentWrapper: {
    display: 'flex',
    flexDirection: 'row',
    gap: '20px',
  },
  
  leftSidebar: {
    flex: '0 0 280px',
    backgroundColor: '#FFF9F0',
    borderRadius: '12px',
    padding: '20px',
    height: 'fit-content',
    position: 'sticky',
    top: '20px',
    border: '1px solid #E8D4B9',
  },
  
  filterHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '24px',
    position: 'relative',
  },
  
  filterTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#8B4513',
    margin: '0',
  },
  
  closeFiltersButton: {
    position: 'absolute',
    right: '0',
    background: 'none',
    border: 'none',
    fontSize: '24px',
    color: '#8B4513',
    cursor: 'pointer',
    padding: '4px',
  },
  
  filterSection: {
    marginBottom: '24px',
    borderBottom: '1px solid #E8D4B9',
    paddingBottom: '16px',
  },
  
  filterHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
    cursor: 'pointer',
  },
  
  filterSubtitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#8B4513',
    margin: '0',
  },
  
  filterOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  
  categoryButton: (isActive) => ({
    width: '100%',
    padding: '10px',
    backgroundColor: isActive ? '#F5E6D3' : 'transparent',
    color: isActive ? '#8B4513' : '#666',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    fontWeight: isActive ? '600' : '400',
    fontSize: '14px',
    borderRadius: '6px',
  }),
  
  priceRangeContainer: {
    marginTop: '12px',
  },
  
  priceSliderContainer: {
    backgroundColor: '#FFF8DC',
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid #E8D4B9',
  },
  
  rangeInput: {
    width: '100%',
    marginBottom: '12px',
    WebkitAppearance: 'none',
    height: '6px',
    background: '#E8D4B9',
    borderRadius: '3px',
    outline: 'none',
  },
  
  priceDisplay: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '14px',
  },
  
  priceLabel: {
    color: '#666',
    fontWeight: '500',
  },
  
  priceValue: {
    color: '#8B4513',
    fontWeight: 'bold',
    fontSize: '16px',
  },
  
  materialGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '8px',
    marginTop: '12px',
  },
  
  materialButton: (isSelected) => ({
    padding: '8px',
    backgroundColor: isSelected ? '#8B4513' : '#F5E6D3',
    color: isSelected ? 'white' : '#8B4513',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '12px',
    textAlign: 'center',
  }),
  
  clearFiltersButton: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#8B4513',
    color: '#FFF8DC',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '15px',
    marginTop: '16px',
    boxShadow: '0 2px 8px rgba(139, 69, 19, 0.2)',
  },
  
  rightContent: {
    flex: 1,
    minWidth: 0,
  },
  
  pageTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: '24px',
    marginTop: '0',
  },
  
  sortBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    backgroundColor: '#FFF8DC',
    padding: '16px',
    borderRadius: '10px',
    flexWrap: 'wrap',
    gap: '16px',
    border: '1px solid #E8D4B9',
  },
  
  resultsCount: {
    fontSize: '14px',
    color: '#666',
    fontWeight: '500',
  },
  
  sortContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  
  sortSelect: {
    padding: '10px 16px',
    borderRadius: '6px',
    border: '2px solid #8B4513',
    backgroundColor: 'white',
    color: '#8B4513',
    fontWeight: '600',
    fontSize: '14px',
    cursor: 'pointer',
    minWidth: '180px',
    outline: 'none',
  },
  
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  
  productCard: {
    backgroundColor: '#FFF8DC',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    cursor: 'pointer',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #E8D4B9',
  },
  
  productImageWrapper: {
    position: 'relative',
    width: '100%',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  
  productImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  
  imageOverlay: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(139, 69, 19, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: '0',
  },
  
  viewDetailsText: {
    color: 'white',
    fontWeight: '600',
    fontSize: '14px',
    padding: '8px 16px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
  },
  
  productInfo: {
    padding: '16px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  
  productName: {
    fontSize: '15px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#333',
    lineHeight: '1.3',
  },
  
  price: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: '12px',
  },
  
  specs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '12px',
  },
  
  specItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
  },
  
  specLabel: {
    color: '#666',
  },
  
  specValue: {
    color: '#8B4513',
    fontWeight: '500',
  },
  
  enquireButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#8B4513',
    color: '#FFF8DC',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginTop: 'auto',
    boxShadow: '0 2px 6px rgba(139, 69, 19, 0.2)',
  },
  
  categorySection: {
    marginBottom: '40px',
    overflow: 'hidden',
  },
  
  categoryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '12px',
  },
  
  categoryTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#8B4513',
    margin: '0',
  },
  
  flowingContainer: {
    display: 'flex',
    overflow: 'hidden',
    position: 'relative',
  },
  
  flowingTrack: {
    display: 'flex',
    gap: '16px',
    willChange: 'transform',
  },
  
  flowingItem: {
    width: '250px',
    flexShrink: '0',
  },
  
  // Popup Styles
  popupOverlay: {
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '10px',
  },
  
  popupContainer: {
    backgroundColor: 'white',
    borderRadius: '16px',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
    animation: 'popupFadeIn 0.3s ease-out',
  },
  
  closePopupButton: {
    position: 'absolute',
    backgroundColor: '#8B4513',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
  },
  
  popupContent: {
    display: 'flex',
    height: '100%',
  },
  
  popupImageContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9F0',
  },
  
  popupImage: {
    width: '100%',
    objectFit: 'contain',
    borderRadius: '8px',
  },
  
  popupDetails: {
    overflowY: 'auto',
    backgroundColor: '#FFF8DC',
  },
  
  popupProductName: {
    fontWeight: 'bold',
    color: '#8B4513',
    lineHeight: '1.2',
  },
  
  popupInfoSection: {
    marginBottom: '20px',
  },
  
  popupSectionTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#666',
    marginBottom: '6px',
    textTransform: 'uppercase',
  },
  
  popupPrice: {
    fontWeight: 'bold',
    color: '#8B4513',
  },
  
  popupMaterial: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#8B4513',
    padding: '6px 12px',
    backgroundColor: '#F5E6D3',
    borderRadius: '6px',
    display: 'inline-block',
  },
  
  popupSpecs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  
  popupSpecItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '15px',
  },
  
  popupSpecLabel: {
    color: '#666',
    fontWeight: '500',
  },
  
  popupSpecValue: {
    color: '#8B4513',
    fontWeight: '600',
  },
  
  popupDescription: {
    color: '#555',
    margin: '0',
  },
  
  popupCategory: {
    fontWeight: '600',
    color: '#8B4513',
    padding: '6px 12px',
    backgroundColor: '#F5E6D3',
    borderRadius: '6px',
    display: 'inline-block',
  },
  
  popupEnquireButton: {
    width: '100%',
    backgroundColor: '#8B4513',
    color: '#FFF8DC',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)',
  },
};

// Add media queries (keep your existing media queries)
const mediaQueries = `
  @media (max-width: 1200px) {
    .container {
      padding: 1.5rem 1rem;
      gap: 1.5rem;
    }
    
    .left-sidebar {
      flex: 0 0 240px;
    }
  }
  
  @media (max-width: 1024px) {
    .container {
      flex-direction: column;
    }
    
    .left-sidebar {
      position: static;
      width: 100%;
      flex: none;
    }
    
    .right-content {
      width: 100%;
    }
  }
  
  @media (max-width: 768px) {
    .product-grid {
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 16px;
    }
    
    .page-title {
      font-size: 24px;
      margin-bottom: 20px;
    }
    
    .material-grid {
      grid-template-columns: repeat(3, 1fr);
    }
    
    .category-title {
      font-size: 20px;
    }
    
    .flowing-track {
      gap: 12px;
    }
    
    .flowing-item {
      width: 180px;
    }
    
    .product-image {
      height: 180px;
    }
    
    .sort-bar {
      flex-direction: column;
      gap: 12px;
      align-items: flex-start;
    }
    
    .popup-overlay {
      padding: 5px;
    }
  }
  
  @media (max-width: 480px) {
    .product-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
    
    .page-title {
      font-size: 22px;
    }
    
    .product-card {
      height: auto;
    }
    
    .product-image {
      height: 160px;
    }
    
    .flowing-item {
      width: 160px;
    }
    
    .product-info {
      padding: 12px;
    }
    
    .product-name {
      font-size: 14px;
      height: 36px;
    }
    
    .price {
      font-size: 16px;
    }
    
    .enquire-button {
      padding: 10px;
      font-size: 13px;
    }
    
    .material-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    
    .popup-container {
      border-radius: 12px;
    }
  }
  
  @media (max-width: 360px) {
    .product-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    
    .product-image {
      height: 140px;
    }
    
    .flowing-item {
      width: 140px;
    }
  }
`;

// Add media queries to document
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = mediaQueries;
  document.head.appendChild(style);
}

export default Textiles;