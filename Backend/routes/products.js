const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all products with filtering
router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      subCategory, 
      collection,
      minPrice, 
      maxPrice, 
      size,
      material,
      isFeatured,
      limit 
    } = req.query;

    // Build filter object
    let filter = {};
    
    if (category) filter.category = category;
    if (subCategory) filter.subCategory = subCategory;
    if (collection) filter.collection = collection;
    if (isFeatured) filter.isFeatured = isFeatured === 'true';
    
    // Only show available products
    filter.isAvailable = true;
    
    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }
    
    // Size filter
    if (size) {
      filter.sizes = { $in: size.split(',') };
    }
    
    // Material filter
    if (material) {
      filter.material = { $in: material.split(',') };
    }

    // Execute query
    let query = Product.find(filter).sort({ createdAt: -1 });
    
    // Apply limit if specified
    if (limit) {
      query = query.limit(parseInt(limit));
    }

    const products = await query;
    
    res.json({
      success: true,
      count: products.length,
      products
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    res.json({
      success: true,
      product
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET products by category (for category pages)
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { subCategory, limit } = req.query;
    
    let filter = { 
      category,
      isAvailable: true 
    };
    
    if (subCategory) {
      filter.subCategory = subCategory;
    }
    
    let query = Product.find(filter).sort({ createdAt: -1 });
    
    if (limit) {
      query = query.limit(parseInt(limit));
    }
    
    const products = await query;
    
    res.json({
      success: true,
      count: products.length,
      category,
      products
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET products by collection (for homepage sections)
router.get('/collection/:collection', async (req, res) => {
  try {
    const { collection } = req.params;
    const { limit } = req.query;
    
    let filter = { 
      collection,
      isAvailable: true 
    };
    
    let query = Product.find(filter).sort({ createdAt: -1 });
    
    if (limit) {
      query = query.limit(parseInt(limit));
    }
    
    const products = await query;
    
    res.json({
      success: true,
      count: products.length,
      collection,
      products
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET featured products
router.get('/featured/all', async (req, res) => {
  try {
    const { limit } = req.query;
    
    let filter = { 
      isFeatured: true,
      isAvailable: true 
    };
    
    let query = Product.find(filter).sort({ createdAt: -1 });
    
    if (limit) {
      query = query.limit(parseInt(limit));
    }
    
    const products = await query;
    
    res.json({
      success: true,
      count: products.length,
      products
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET products for specific category with all filters (for your product pages)
router.get('/filter/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { 
      subCategory,
      minPrice,
      maxPrice,
      size,
      material,
      sortBy
    } = req.query;

    // Build filter
    let filter = { 
      category,
      isAvailable: true 
    };
    
    if (subCategory && subCategory !== 'all') {
      filter.subCategory = subCategory;
    }
    
    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }
    
    // Size filter
    if (size) {
      filter.sizes = { $in: size.split(',') };
    }
    
    // Material filter
    if (material) {
      filter.material = { $in: material.split(',') };
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sortBy) {
      switch(sortBy) {
        case 'price-low':
          sortOption = { price: 1 };
          break;
        case 'price-high':
          sortOption = { price: -1 };
          break;
        case 'name':
          sortOption = { name: 1 };
          break;
        default:
          sortOption = { createdAt: -1 };
      }
    }

    const products = await Product.find(filter).sort(sortOption);
    
    // Get unique values for filters (for your filter sidebar)
    const allProducts = await Product.find({ category });
    const availableSizes = [...new Set(allProducts.flatMap(p => p.sizes))];
    const availableMaterials = [...new Set(allProducts.map(p => p.material).filter(Boolean))];
    
    res.json({
      success: true,
      count: products.length,
      products,
      filters: {
        sizes: availableSizes,
        materials: availableMaterials
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;