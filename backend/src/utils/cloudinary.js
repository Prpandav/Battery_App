const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload an image buffer to Cloudinary using base64
 */
const uploadImageBuffer = async (buffer, mimetype, folder = 'dev_lithium/products') => {
  return new Promise((resolve, reject) => {
    // Convert buffer to Base64 string
    const b64 = Buffer.from(buffer).toString('base64');
    const dataURI = `data:${mimetype};base64,${b64}`;

    cloudinary.uploader.upload(dataURI, { folder }, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
  });
};

/**
 * Delete an image from Cloudinary by its public ID
 */
const deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting image from Cloudinary:', error);
    throw error;
  }
};

module.exports = {
  cloudinary,
  uploadImageBuffer,
  deleteImage,
};
