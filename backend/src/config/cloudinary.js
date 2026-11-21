const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * Checks whether valid Cloudinary credentials exist in environment
 */
function isConfigured() {
  return Boolean(
    (process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET) ||
      process.env.CLOUDINARY_URL
  );
}

/**
 * Upload an in-memory buffer to Cloudinary using upload_stream
 * @param {Buffer} buffer - File buffer from multer
 * @param {Object} options - Cloudinary upload options (folder, public_id, etc.)
 * @returns {Promise<Object>} Cloudinary upload response
 */
function uploadBuffer(buffer, options = {}) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: "image",
        ...options,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
}

/**
 * Delete one or more images from Cloudinary by public ID
 * @param {string|string[]} publicIds - Single public ID or array of public IDs
 */
async function deleteImages(publicIds) {
  if (!publicIds) return;
  const ids = Array.isArray(publicIds) ? publicIds : [publicIds];
  if (ids.length === 0) return;

  try {
    if (ids.length === 1) {
      await cloudinary.uploader.destroy(ids[0]);
    } else {
      await cloudinary.api.delete_resources(ids);
    }
  } catch (error) {
    console.error("Cloudinary delete error:", error);
  }
}

/**
 * Generates an optimized thumbnail URL for a given public_id or secure_url
 */
function generateThumbnailUrl(secureUrl) {
  if (!secureUrl || !secureUrl.includes("cloudinary.com")) return secureUrl;
  return secureUrl.replace(
    "/upload/",
    "/upload/c_fill,w_250,h_250,g_auto,q_auto,f_auto/"
  );
}

module.exports = {
  cloudinary,
  isConfigured,
  uploadBuffer,
  deleteImages,
  generateThumbnailUrl,
};
