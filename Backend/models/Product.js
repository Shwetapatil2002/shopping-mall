const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  image: { type: String, required: true },
  cloudinaryPublicId: { type: String }, // Store Cloudinary public ID for deletion
  category: { 
    type: String, 
    enum: ['mens', 'womens', 'kids', 'textiles'],
    required: true 
  },
  subCategory: { type: String, required: true },
  collection: { type: String, default: 'none' },
  sizes: [{ type: String }],
  material: { type: String },
  width: { type: String },
  weight: { type: String },
  ageGroup: { type: String },
  isAvailable: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);