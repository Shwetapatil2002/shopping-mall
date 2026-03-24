/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, LogOut, Package, Images, MoveUp, MoveDown, Eye, EyeOff } from 'lucide-react';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [heroSlides, setHeroSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showHeroForm, setShowHeroForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingHero, setEditingHero] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [heroImagePreview, setHeroImagePreview] = useState(null);
  const navigate = useNavigate();

  // Product form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    imageFile: null,
    category: 'mens',
    subCategory: '',
    collection: 'none',
    sizes: [],
    material: '',
    width: '',
    weight: '',
    ageGroup: '',
    isAvailable: true,
    isFeatured: false
  });

  // Hero slide form state
  const [heroFormData, setHeroFormData] = useState({
    imageFile: null,
    title: '',
    subtitle: '',
    buttonText: 'Shop Now',
    buttonLink: '/contact',
    order: 0,
    isActive: true
  });

  useEffect(() => {
    checkAuth();
    fetchProducts();
    fetchHeroSlides();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/check-auth', {
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.isAuthenticated) {
        navigate('/admin/login');
      }
    } catch (error) {
      navigate('/admin/login');
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/products', {
        credentials: 'include'
      });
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

  const fetchHeroSlides = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/hero-slides/admin/all', {
        credentials: 'include'
      });
      const data = await response.json();
      if (data.success) {
        setHeroSlides(data.slides);
      }
    } catch (error) {
      console.error('Error fetching hero slides:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:5000/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
      navigate('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Product handlers
  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'file') {
      const file = files[0];
      setFormData(prev => ({
        ...prev,
        [name]: file
      }));
      
      // Create preview URL
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSizeToggle = (size) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    
    // Append all form fields
    Object.keys(formData).forEach(key => {
      if (key === 'sizes') {
        formDataToSend.append(key, formData[key].join(','));
      } else if (key === 'imageFile' && formData[key]) {
        formDataToSend.append('image', formData[key]);
      } else if (key !== 'imageFile' && formData[key] !== null && formData[key] !== undefined && formData[key] !== '') {
        formDataToSend.append(key, formData[key].toString());
      }
    });
    
    try {
      const url = editingProduct
        ? `http://localhost:5000/api/admin/products/${editingProduct._id}`
        : 'http://localhost:5000/api/admin/products';
      
      const method = editingProduct ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        body: formDataToSend,
        credentials: 'include',
      });
      
      const data = await response.json();
      if (data.success) {
        fetchProducts();
        setShowAddForm(false);
        setEditingProduct(null);
        resetForm();
        setImagePreview(null);
      } else {
        alert(data.message || 'Error saving product');
      }
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product. Please try again.');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      originalPrice: product.originalPrice || '',
      imageFile: null,
      category: product.category || 'mens',
      subCategory: product.subCategory || '',
      collection: product.collection || 'none',
      sizes: product.sizes || [],
      material: product.material || '',
      width: product.width || '',
      weight: product.weight || '',
      ageGroup: product.ageGroup || '',
      isAvailable: product.isAvailable !== false,
      isFeatured: product.isFeatured || false
    });
    setImagePreview(product.image || null);
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/admin/products/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await response.json();
      if (data.success) {
        fetchProducts();
      } else {
        alert(data.message || 'Error deleting product');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Error deleting product. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      imageFile: null,
      category: 'mens',
      subCategory: '',
      collection: 'none',
      sizes: [],
      material: '',
      width: '',
      weight: '',
      ageGroup: '',
      isAvailable: true,
      isFeatured: false
    });
    setImagePreview(null);
  };

  // Hero slide handlers
  const handleHeroInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'file') {
      const file = files[0];
      setHeroFormData(prev => ({
        ...prev,
        [name]: file
      }));
      
      // Create preview URL
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setHeroImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setHeroImagePreview(null);
      }
    } else {
      setHeroFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleHeroSubmit = async (e) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    
    // Append all form fields
    Object.keys(heroFormData).forEach(key => {
      if (key === 'imageFile' && heroFormData[key]) {
        formDataToSend.append('image', heroFormData[key]);
      } else if (key !== 'imageFile' && heroFormData[key] !== null && heroFormData[key] !== undefined && heroFormData[key] !== '') {
        formDataToSend.append(key, heroFormData[key].toString());
      }
    });
    
    try {
      const url = editingHero
        ? `http://localhost:5000/api/hero-slides/admin/${editingHero._id}`
        : 'http://localhost:5000/api/hero-slides/admin';
      
      const method = editingHero ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        body: formDataToSend,
        credentials: 'include',
      });
      
      const data = await response.json();
      if (data.success) {
        fetchHeroSlides();
        setShowHeroForm(false);
        setEditingHero(null);
        resetHeroForm();
        setHeroImagePreview(null);
      } else {
        alert(data.message || 'Error saving hero slide');
      }
    } catch (error) {
      console.error('Error saving hero slide:', error);
      alert('Error saving hero slide. Please try again.');
    }
  };

  const handleHeroEdit = (slide) => {
    setEditingHero(slide);
    setHeroFormData({
      imageFile: null,
      title: slide.title || '',
      subtitle: slide.subtitle || '',
      buttonText: slide.buttonText || 'Shop Now',
      buttonLink: slide.buttonLink || '/contact',
      order: slide.order || 0,
      isActive: slide.isActive !== false
    });
    setHeroImagePreview(slide.image || null);
    setShowHeroForm(true);
  };

  const handleHeroDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hero slide?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/hero-slides/admin/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await response.json();
      if (data.success) {
        fetchHeroSlides();
      } else {
        alert(data.message || 'Error deleting hero slide');
      }
    } catch (error) {
      console.error('Error deleting hero slide:', error);
      alert('Error deleting hero slide. Please try again.');
    }
  };

  const handleReorder = async (slideId, direction) => {
    const currentIndex = heroSlides.findIndex(s => s._id === slideId);
    if (direction === 'up' && currentIndex === 0) return;
    if (direction === 'down' && currentIndex === heroSlides.length - 1) return;

    const newSlides = [...heroSlides];
    const swapIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    // Swap order values
    const tempOrder = newSlides[currentIndex].order;
    newSlides[currentIndex].order = newSlides[swapIndex].order;
    newSlides[swapIndex].order = tempOrder;
    
    // Swap positions in array
    [newSlides[currentIndex], newSlides[swapIndex]] = [newSlides[swapIndex], newSlides[currentIndex]];
    
    setHeroSlides(newSlides);
    
    // Save new order to backend
    try {
      await fetch('http://localhost:5000/api/hero-slides/admin/reorder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ slides: newSlides.map((s, i) => ({ _id: s._id, order: i })) }),
      });
    } catch (error) {
      console.error('Error reordering slides:', error);
      fetchHeroSlides(); // Refresh to undo changes if failed
    }
  };

  const resetHeroForm = () => {
    setHeroFormData({
      imageFile: null,
      title: '',
      subtitle: '',
      buttonText: 'Shop Now',
      buttonLink: '/contact',
      order: heroSlides.length,
      isActive: true
    });
    setHeroImagePreview(null);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#F5F5DC',
      padding: '2rem',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      backgroundColor: 'white',
      padding: '1rem 2rem',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    title: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#8B4513',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    addButton: {
      backgroundColor: '#8B4513',
      color: '#FFF8DC',
      border: 'none',
      padding: '0.8rem 1.5rem',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    logoutButton: {
      backgroundColor: '#dc2626',
      color: 'white',
      border: 'none',
      padding: '0.8rem 1.5rem',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    formContainer: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      marginBottom: '2rem',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    form: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    },
    label: {
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#555',
    },
    input: {
      padding: '0.8rem',
      borderRadius: '8px',
      border: '2px solid #E8D4B9',
      fontSize: '1rem',
      outline: 'none',
    },
    select: {
      padding: '0.8rem',
      borderRadius: '8px',
      border: '2px solid #E8D4B9',
      fontSize: '1rem',
      outline: 'none',
      backgroundColor: 'white',
    },
    textarea: {
      padding: '0.8rem',
      borderRadius: '8px',
      border: '2px solid #E8D4B9',
      fontSize: '1rem',
      outline: 'none',
      minHeight: '100px',
      resize: 'vertical',
    },
    checkboxGroup: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: '0.5rem',
    },
    checkbox: {
      width: '20px',
      height: '20px',
      cursor: 'pointer',
    },
    sizesContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      marginTop: '0.5rem',
    },
    sizeButton: (isSelected) => ({
      padding: '0.5rem 1rem',
      backgroundColor: isSelected ? '#8B4513' : '#F5E6D3',
      color: isSelected ? 'white' : '#8B4513',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '0.9rem',
      fontWeight: '600',
    }),
    submitButton: {
      gridColumn: '1 / -1',
      padding: '1rem',
      backgroundColor: '#8B4513',
      color: '#FFF8DC',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '1rem',
    },
    cancelButton: {
      gridColumn: '1 / -1',
      padding: '1rem',
      backgroundColor: '#6B7280',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '0.5rem',
    },
    productGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1.5rem',
      marginTop: '2rem',
    },
    productCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    productImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
    },
    productInfo: {
      padding: '1.5rem',
    },
    productName: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '0.5rem',
    },
    productPrice: {
      fontSize: '1.1rem',
      fontWeight: 'bold',
      color: '#8B4513',
      marginBottom: '0.5rem',
    },
    productCategory: {
      fontSize: '0.9rem',
      color: '#666',
      marginBottom: '1rem',
    },
    productActions: {
      display: 'flex',
      gap: '0.5rem',
    },
    editButton: {
      flex: 1,
      padding: '0.5rem',
      backgroundColor: '#3B82F6',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.3rem',
    },
    deleteButton: {
      flex: 1,
      padding: '0.5rem',
      backgroundColor: '#EF4444',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.3rem',
    },
    loading: {
      textAlign: 'center',
      fontSize: '1.2rem',
      color: '#8B4513',
      padding: '2rem',
    },
    heroSection: {
      marginTop: '2rem',
      padding: '1rem',
      backgroundColor: '#FFF8F0',
      borderRadius: '12px',
    },
    heroGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1.5rem',
      marginTop: '1rem',
    },
    heroCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      position: 'relative',
    },
    heroImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
    },
    heroInfo: {
      padding: '1.5rem',
    },
    heroTitle: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '0.5rem',
    },
    heroSubtitle: {
      fontSize: '0.9rem',
      color: '#666',
      marginBottom: '0.5rem',
    },
    heroBadge: (isActive) => ({
      display: 'inline-block',
      padding: '0.2rem 0.8rem',
      borderRadius: '12px',
      fontSize: '0.8rem',
      fontWeight: '600',
      backgroundColor: isActive ? '#10B981' : '#EF4444',
      color: 'white',
      marginBottom: '0.5rem',
    }),
    heroActions: {
      display: 'flex',
      gap: '0.5rem',
      marginTop: '1rem',
    },
    reorderButton: {
      padding: '0.3rem',
      backgroundColor: '#6B7280',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.2rem',
      fontSize: '0.8rem',
    },
    imagePreview: {
      marginTop: '0.5rem',
      padding: '0.5rem',
      backgroundColor: '#F5F5DC',
      borderRadius: '8px',
      textAlign: 'center',
    },
    previewImage: {
      maxWidth: '100%',
      maxHeight: '150px',
      objectFit: 'contain',
      borderRadius: '8px',
    },
  };

  const sizeOptions = {
    mens: ['S', 'M', 'L', 'XL', '28', '30', '32', '34', '36'],
    womens: ['XS', 'S', 'M', 'L', 'XL', '28', '30', '32'],
    kids: ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y'],
    textiles: []
  };

  const subCategoryOptions = {
    mens: ['formal', 'ethnic', 'casual'],
    womens: ['sarees', 'ethnic', 'western'],
    kids: ['girls', 'boys', 'ethnic'],
    textiles: ['luxury', 'traditional', 'designer']
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>
          <Package size={32} /> Admin Dashboard
        </h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={styles.addButton} onClick={() => {
            setShowHeroForm(!showHeroForm);
            setEditingHero(null);
            resetHeroForm();
          }}>
            <Images size={20} /> {showHeroForm ? 'Close Hero Form' : 'Manage Hero Slides'}
          </button>
          <button style={styles.addButton} onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingProduct(null);
            resetForm();
          }}>
            <Plus size={20} /> {showAddForm ? 'Close' : 'Add Product'}
          </button>
          <button style={styles.logoutButton} onClick={handleLogout}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      {/* Hero Slides Management */}
      {showHeroForm && (
        <div style={styles.formContainer}>
          <h2 style={{ color: '#8B4513', marginBottom: '1.5rem' }}>
            {editingHero ? 'Edit Hero Slide' : 'Add New Hero Slide'}
          </h2>
          <form style={styles.form} onSubmit={handleHeroSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Hero Image *</label>
              <input
                type="file"
                name="imageFile"
                style={styles.input}
                onChange={handleHeroInputChange}
                accept="image/*"
                required={!editingHero}
              />
              {heroImagePreview && (
                <div style={styles.imagePreview}>
                  <img src={heroImagePreview} alt="Preview" style={styles.previewImage} />
                  <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>
                    {!editingHero ? 'New image preview' : 'Current image (upload new to replace)'}
                  </p>
                </div>
              )}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Title *</label>
              <input
                type="text"
                name="title"
                style={styles.input}
                value={heroFormData.title}
                onChange={handleHeroInputChange}
                required
                placeholder="e.g., Womens Fashion Collection"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Subtitle *</label>
              <input
                type="text"
                name="subtitle"
                style={styles.input}
                value={heroFormData.subtitle}
                onChange={handleHeroInputChange}
                required
                placeholder="e.g., Beautiful Wedding Collections"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Button Text</label>
              <input
                type="text"
                name="buttonText"
                style={styles.input}
                value={heroFormData.buttonText}
                onChange={handleHeroInputChange}
                placeholder="Shop Now"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Button Link</label>
              <input
                type="text"
                name="buttonLink"
                style={styles.input}
                value={heroFormData.buttonLink}
                onChange={handleHeroInputChange}
                placeholder="/contact"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Order (position)</label>
              <input
                type="number"
                name="order"
                style={styles.input}
                value={heroFormData.order}
                onChange={handleHeroInputChange}
                placeholder="0"
              />
            </div>

            <div style={{ ...styles.formGroup, ...styles.checkboxGroup }}>
              <input
                type="checkbox"
                name="isActive"
                id="isActive"
                style={styles.checkbox}
                checked={heroFormData.isActive}
                onChange={handleHeroInputChange}
              />
              <label htmlFor="isActive" style={styles.label}>Active</label>
            </div>

            <button type="submit" style={styles.submitButton}>
              {editingHero ? 'Update Hero Slide' : 'Add Hero Slide'}
            </button>
            
            <button 
              type="button" 
              style={styles.cancelButton}
              onClick={() => {
                setShowHeroForm(false);
                setEditingHero(null);
                resetHeroForm();
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Hero Slides List */}
      {heroSlides.length > 0 && (
        <div style={styles.heroSection}>
          <h2 style={{ color: '#8B4513', marginBottom: '1rem', fontSize: '1.5rem' }}>
            Current Hero Slides ({heroSlides.length})
          </h2>
          <div style={styles.heroGrid}>
            {heroSlides.map((slide, index) => (
              <div key={slide._id} style={styles.heroCard}>
                <img src={slide.image} alt={slide.title} style={styles.heroImage} />
                <div style={styles.heroInfo}>
                  <div style={styles.heroBadge(slide.isActive)}>
                    {slide.isActive ? 'Active' : 'Inactive'}
                  </div>
                  <h3 style={styles.heroTitle}>{slide.title}</h3>
                  <p style={styles.heroSubtitle}>{slide.subtitle}</p>
                  <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>
                    Order: {slide.order}
                  </p>
                  <div style={styles.heroActions}>
                    <button 
                      style={styles.editButton}
                      onClick={() => handleHeroEdit(slide)}
                    >
                      <Edit size={16} /> Edit
                    </button>
                    <button 
                      style={styles.deleteButton}
                      onClick={() => handleHeroDelete(slide._id)}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                    <button 
                      style={styles.reorderButton}
                      onClick={() => handleReorder(slide._id, 'up')}
                      disabled={index === 0}
                    >
                      <MoveUp size={14} />
                    </button>
                    <button 
                      style={styles.reorderButton}
                      onClick={() => handleReorder(slide._id, 'down')}
                      disabled={index === heroSlides.length - 1}
                    >
                      <MoveDown size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Product Management */}
      {showAddForm && (
        <div style={styles.formContainer}>
          <h2 style={{ color: '#8B4513', marginBottom: '1.5rem' }}>
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h2>
          <form style={styles.form} onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Product Name *</label>
              <input
                type="text"
                name="name"
                style={styles.input}
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Description *</label>
              <textarea
                name="description"
                style={styles.textarea}
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Price (₹) *</label>
              <input
                type="number"
                name="price"
                style={styles.input}
                value={formData.price}
                onChange={handleInputChange}
                required
                step="0.01"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Original Price (₹)</label>
              <input
                type="number"
                name="originalPrice"
                style={styles.input}
                value={formData.originalPrice}
                onChange={handleInputChange}
                step="0.01"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Product Image *</label>
              <input
                type="file"
                name="imageFile"
                style={styles.input}
                onChange={handleInputChange}
                accept="image/*"
                required={!editingProduct}
              />
              {imagePreview && (
                <div style={styles.imagePreview}>
                  <img src={imagePreview} alt="Preview" style={styles.previewImage} />
                  <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>
                    {!editingProduct ? 'New image preview' : 'Current image (upload new to replace)'}
                  </p>
                </div>
              )}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Category *</label>
              <select
                name="category"
                style={styles.select}
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="mens">Men's Wear</option>
                <option value="womens">Women's Wear</option>
                <option value="kids">Kids Wear</option>
                <option value="textiles">Textiles</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Sub Category *</label>
              <select
                name="subCategory"
                style={styles.select}
                value={formData.subCategory}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Sub Category</option>
                {subCategoryOptions[formData.category]?.map(option => (
                  <option key={option} value={option}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Collection</label>
              <select
                name="collection"
                style={styles.select}
                value={formData.collection}
                onChange={handleInputChange}
              >
                <option value="none">None</option>
                <option value="festival">Festival</option>
                <option value="wedding">Wedding</option>
                <option value="winter">Winter</option>
                <option value="hot-deals">Hot Deals</option>
                <option value="fresh-arrivals">Fresh Arrivals</option>
                <option value="featured">Featured</option>
              </select>
            </div>

            {formData.category !== 'textiles' && (
              <div style={styles.formGroup}>
                <label style={styles.label}>Material</label>
                <input
                  type="text"
                  name="material"
                  style={styles.input}
                  value={formData.material}
                  onChange={handleInputChange}
                />
              </div>
            )}

            {formData.category === 'textiles' && (
              <>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Width</label>
                  <input
                    type="text"
                    name="width"
                    style={styles.input}
                    value={formData.width}
                    onChange={handleInputChange}
                    placeholder="e.g., 45 inches"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Weight</label>
                  <input
                    type="text"
                    name="weight"
                    style={styles.input}
                    value={formData.weight}
                    onChange={handleInputChange}
                    placeholder="e.g., 12 GSM"
                  />
                </div>
              </>
            )}

            {formData.category === 'kids' && (
              <div style={styles.formGroup}>
                <label style={styles.label}>Age Group</label>
                <input
                  type="text"
                  name="ageGroup"
                  style={styles.input}
                  value={formData.ageGroup}
                  onChange={handleInputChange}
                  placeholder="e.g., 2-7 years"
                />
              </div>
            )}

            {formData.category !== 'textiles' && (
              <div style={styles.formGroup}>
                <label style={styles.label}>Sizes</label>
                <div style={styles.sizesContainer}>
                  {sizeOptions[formData.category]?.map(size => (
                    <button
                      key={size}
                      type="button"
                      style={styles.sizeButton(formData.sizes.includes(size))}
                      onClick={() => handleSizeToggle(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div style={{ ...styles.formGroup, ...styles.checkboxGroup }}>
              <input
                type="checkbox"
                name="isAvailable"
                id="isAvailable"
                style={styles.checkbox}
                checked={formData.isAvailable}
                onChange={handleInputChange}
              />
              <label htmlFor="isAvailable" style={styles.label}>Available in Stock</label>
            </div>

            <div style={{ ...styles.formGroup, ...styles.checkboxGroup }}>
              <input
                type="checkbox"
                name="isFeatured"
                id="isFeatured"
                style={styles.checkbox}
                checked={formData.isFeatured}
                onChange={handleInputChange}
              />
              <label htmlFor="isFeatured" style={styles.label}>Featured Product</label>
            </div>

            <button type="submit" style={styles.submitButton}>
              {editingProduct ? 'Update Product' : 'Add Product'}
            </button>
            
            <button 
              type="button" 
              style={styles.cancelButton}
              onClick={() => {
                setShowAddForm(false);
                setEditingProduct(null);
                resetForm();
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div style={styles.productGrid}>
        {products.map(product => (
          <div key={product._id} style={styles.productCard}>
            <img src={product.image} alt={product.name} style={styles.productImage} />
            <div style={styles.productInfo}>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.productPrice}>₹{product.price.toLocaleString()}</p>
              <p style={styles.productCategory}>
                {product.category} / {product.subCategory}
              </p>
              <div style={styles.productActions}>
                <button 
                  style={styles.editButton}
                  onClick={() => handleEdit(product)}
                >
                  <Edit size={16} /> Edit
                </button>
                <button 
                  style={styles.deleteButton}
                  onClick={() => handleDelete(product._id)}
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;