const express = require('express');
const router = express.Router();
const multer = require('multer');
const Admin = require('../models/Admin');
const Product = require('../models/Product');
const { uploadToCloudinary, deleteFromCloudinary, getPublicIdFromUrl } = require('../utils/cloudinary');

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, JPG, WEBP, and GIF are allowed.'));
    }
  }
});

// Simple authentication middleware
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.isAuthenticated) {
    return next();
  }
  res.status(401).json({ 
    success: false, 
    message: 'Please login first' 
  });
};

// Initialize admin user (run once)
const initializeAdmin = async () => {
  try {
    const adminExists = await Admin.findOne({ username: 'admin' });
    if (!adminExists) {
      const admin = new Admin({
        username: 'admin',
        password: 'admin123'
      });
      await admin.save();
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
  } catch (error) {
    console.error('Error creating admin:', error);
  }
};
initializeAdmin();

// Admin Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    
    if (!admin || admin.password !== password) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid username or password' 
      });
    }
    
    req.session.isAuthenticated = true;
    req.session.adminId = admin._id;
    
    res.json({ 
      success: true, 
      message: 'Login successful' 
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Admin Logout
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ 
    success: true, 
    message: 'Logout successful' 
  });
});

// Check auth status
router.get('/check-auth', (req, res) => {
  res.json({ 
    isAuthenticated: req.session && req.session.isAuthenticated ? true : false 
  });
});

// Create product with image upload
router.post('/products', isAuthenticated, upload.single('image'), async (req, res) => {
  try {
    let productData = req.body;
    
    // Handle sizes if it's a string (from form data)
    if (typeof productData.sizes === 'string') {
      productData.sizes = productData.sizes.split(',').filter(s => s);
    }
    
    // Convert string booleans to actual booleans
    productData.isAvailable = productData.isAvailable === 'true';
    productData.isFeatured = productData.isFeatured === 'true';
    
    // Convert string numbers to actual numbers
    if (productData.price) productData.price = parseFloat(productData.price);
    if (productData.originalPrice) productData.originalPrice = parseFloat(productData.originalPrice);
    
    // Upload image to Cloudinary if file provided
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer, 'narayani/products');
      productData.image = uploadResult.secure_url;
      productData.cloudinaryPublicId = uploadResult.public_id;
    } else if (!productData.image) {
      return res.status(400).json({
        success: false,
        message: 'Product image is required'
      });
    }
    
    const product = new Product(productData);
    await product.save();
    
    res.status(201).json({ 
      success: true, 
      message: 'Product created successfully',
      product 
    });
    
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Update product with image upload
router.put('/products/:id', isAuthenticated, upload.single('image'), async (req, res) => {
  try {
    let updateData = req.body;
    const existingProduct = await Product.findById(req.params.id);
    
    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    // Handle sizes if it's a string (from form data)
    if (typeof updateData.sizes === 'string') {
      updateData.sizes = updateData.sizes.split(',').filter(s => s);
    }
    
    // Convert string booleans to actual booleans
    if (updateData.isAvailable !== undefined) updateData.isAvailable = updateData.isAvailable === 'true';
    if (updateData.isFeatured !== undefined) updateData.isFeatured = updateData.isFeatured === 'true';
    
    // Convert string numbers to actual numbers
    if (updateData.price) updateData.price = parseFloat(updateData.price);
    if (updateData.originalPrice) updateData.originalPrice = parseFloat(updateData.originalPrice);
    
    // Handle image upload
    if (req.file) {
      // Delete old image from Cloudinary if it exists
      if (existingProduct.cloudinaryPublicId) {
        await deleteFromCloudinary(existingProduct.cloudinaryPublicId);
      }
      
      // Upload new image
      const uploadResult = await uploadToCloudinary(req.file.buffer, 'narayani/products');
      updateData.image = uploadResult.secure_url;
      updateData.cloudinaryPublicId = uploadResult.public_id;
    }
    
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    res.json({ 
      success: true, 
      message: 'Product updated successfully',
      product 
    });
    
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Delete product
router.delete('/products/:id', isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }
    
    // Delete image from Cloudinary if it exists
    if (product.cloudinaryPublicId) {
      await deleteFromCloudinary(product.cloudinaryPublicId);
    }
    
    await product.deleteOne();
    
    res.json({ 
      success: true, 
      message: 'Product deleted successfully' 
    });
    
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Get all products (protected)
router.get('/products', isAuthenticated, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      products 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Get single product (protected)
router.get('/products/:id', isAuthenticated, async (req, res) => {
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

module.exports = router;