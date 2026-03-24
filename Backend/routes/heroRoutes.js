const express = require('express');
const router = express.Router();
const multer = require('multer');
const HeroSlide = require('../models/HeroSlide');
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinary');

const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

// Admin authentication middleware
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.isAuthenticated) {
    return next();
  }
  res.status(401).json({ success: false, message: 'Please login first' });
};

// Get all active hero slides (public)
router.get('/', async (req, res) => {
  try {
    const slides = await HeroSlide.find({ isActive: true }).sort({ order: 1 });
    res.json({ success: true, slides });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all hero slides for admin (protected)
router.get('/admin/all', isAuthenticated, async (req, res) => {
  try {
    const slides = await HeroSlide.find().sort({ order: 1 });
    res.json({ success: true, slides });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create hero slide with image upload
router.post('/admin', isAuthenticated, upload.single('image'), async (req, res) => {
  try {
    let slideData = req.body;
    
    // Convert string to boolean
    if (slideData.isActive !== undefined) {
      slideData.isActive = slideData.isActive === 'true';
    }
    
    // Convert order to number
    if (slideData.order) slideData.order = parseInt(slideData.order);
    
    // Upload image to Cloudinary if file provided
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer, 'narayani/hero');
      slideData.image = uploadResult.secure_url;
      slideData.cloudinaryPublicId = uploadResult.public_id;
    } else if (!slideData.image) {
      return res.status(400).json({
        success: false,
        message: 'Hero slide image is required'
      });
    }
    
    const slide = new HeroSlide(slideData);
    await slide.save();
    
    res.status(201).json({ success: true, message: 'Hero slide created successfully', slide });
  } catch (error) {
    console.error('Error creating hero slide:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update hero slide
router.put('/admin/:id', isAuthenticated, upload.single('image'), async (req, res) => {
  try {
    let updateData = req.body;
    const existingSlide = await HeroSlide.findById(req.params.id);
    
    if (!existingSlide) {
      return res.status(404).json({ success: false, message: 'Hero slide not found' });
    }
    
    // Convert string to boolean
    if (updateData.isActive !== undefined) {
      updateData.isActive = updateData.isActive === 'true';
    }
    
    // Convert order to number
    if (updateData.order) updateData.order = parseInt(updateData.order);
    
    // Handle image upload
    if (req.file) {
      // Delete old image from Cloudinary
      if (existingSlide.cloudinaryPublicId) {
        await deleteFromCloudinary(existingSlide.cloudinaryPublicId);
      }
      
      // Upload new image
      const uploadResult = await uploadToCloudinary(req.file.buffer, 'narayani/hero');
      updateData.image = uploadResult.secure_url;
      updateData.cloudinaryPublicId = uploadResult.public_id;
    }
    
    const slide = await HeroSlide.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    res.json({ success: true, message: 'Hero slide updated successfully', slide });
  } catch (error) {
    console.error('Error updating hero slide:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete hero slide
router.delete('/admin/:id', isAuthenticated, async (req, res) => {
  try {
    const slide = await HeroSlide.findById(req.params.id);
    
    if (!slide) {
      return res.status(404).json({ success: false, message: 'Hero slide not found' });
    }
    
    // Delete image from Cloudinary
    if (slide.cloudinaryPublicId) {
      await deleteFromCloudinary(slide.cloudinaryPublicId);
    }
    
    await slide.deleteOne();
    
    res.json({ success: true, message: 'Hero slide deleted successfully' });
  } catch (error) {
    console.error('Error deleting hero slide:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Reorder hero slides
router.post('/admin/reorder', isAuthenticated, async (req, res) => {
  try {
    const { slides } = req.body;
    
    for (const slide of slides) {
      await HeroSlide.findByIdAndUpdate(slide._id, { order: slide.order });
    }
    
    res.json({ success: true, message: 'Slides reordered successfully' });
  } catch (error) {
    console.error('Error reordering slides:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;