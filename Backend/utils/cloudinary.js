const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');

// Configure Cloudinary with explicit settings
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,  // Force HTTPS
  private_cdn: false,  // Use shared CDN
  secure_distribution: null,  // Use default Cloudinary CDN
  cdn_subdomain: true  // Enable CDN subdomains for faster delivery
});

// Test connection with detailed logging
const testCloudinaryConnection = async () => {
  console.log('📸 Cloudinary Configuration:');
  console.log('   Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME);
  console.log('   API Key:', process.env.CLOUDINARY_API_KEY ? '✓ Present' : '✗ Missing');
  console.log('   API Secret:', process.env.CLOUDINARY_API_SECRET ? '✓ Present' : '✗ Missing');
  
  try {
    // Try to access a known image to check delivery
    const testUrl = cloudinary.url('test', {
      secure: true,
      fetch_format: 'auto',
      quality: 'auto'
    });
    console.log('   Test URL generation successful');
    
    // Ping Cloudinary API
    const result = await cloudinary.api.ping();
    console.log('✅ Cloudinary API connection:', result.status);
    
    // List recent uploads to verify your image exists
    const uploads = await cloudinary.api.resources({
      type: 'upload',
      prefix: 'narayani/products',
      max_results: 5
    });
    
    console.log('📁 Recent uploads in narayani/products:');
    if (uploads.resources && uploads.resources.length > 0) {
      uploads.resources.forEach(resource => {
        console.log(`   - ${resource.public_id}: ${resource.secure_url}`);
      });
    } else {
      console.log('   No uploads found in this folder');
    }
    
    return true;
  } catch (error) {
    console.error('❌ Cloudinary error:', error.message);
    console.error('   Full error:', error);
    return false;
  }
};

// Run the test
testCloudinaryConnection();

// Function to upload file buffer to Cloudinary
const uploadToCloudinary = (buffer, folder = 'products') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'gif'],
        transformation: [
          { quality: 'auto' },
          { fetch_format: 'auto' },
          { crop: 'limit' }  // Prevent image from being cropped
        ],
        // Add these for better delivery
        use_filename: true,
        unique_filename: true,
        overwrite: true
      },
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload error:', error);
          reject(error);
        } else {
          console.log('✅ Upload successful:', result.secure_url);
          resolve(result);
        }
      }
    );
    
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};

// Function to delete image from Cloudinary
const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    console.log('✅ Deleted from Cloudinary:', publicId);
    return result;
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
    throw error;
  }
};

// Function to get optimized image URL
const getOptimizedUrl = (publicId, options = {}) => {
  return cloudinary.url(publicId, {
    secure: true,
    fetch_format: 'auto',
    quality: 'auto',
    ...options
  });
};

module.exports = {
  cloudinary,
  uploadToCloudinary,
  deleteFromCloudinary,
  getOptimizedUrl
};