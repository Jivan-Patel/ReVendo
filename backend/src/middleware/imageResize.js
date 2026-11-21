const sharp = require("sharp");
const path = require("path");
const fs = require("fs");
const {
  isConfigured,
  uploadBuffer,
  generateThumbnailUrl,
} = require("../config/cloudinary");
const User = require("../models/User");

const outputFolder = path.join(__dirname, "../../uploads");
if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder, { recursive: true });
}

function sanitizeSlug(str) {
  if (!str) return "unnamed";
  return (
    str
      .toString()
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "_")
      .replace(/_+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 60) || "unnamed"
  );
}

module.exports = async function (req, res, next) {
  if (!req.files || req.files.length === 0) return next();

  req.images = [];

  const useCloudinary = isConfigured();

  if (useCloudinary) {
    try {
      // 1. Resolve User Name for folder {users}
      let userName = req.user?.name;
      if (!userName && req.user?.userId) {
        try {
          const dbUser = await User.findById(req.user.userId).select(
            "name email"
          );
          if (dbUser) userName = dbUser.name || dbUser.email;
        } catch (e) {
          console.warn("Could not fetch user name for Cloudinary folder", e);
        }
      }
      const userFolder = sanitizeSlug(userName || "user");

      // 2. Resolve Product Title for folder {Product}
      const productFolder = sanitizeSlug(req.body.title || "product");

      // Folder structure: reVendo/{users}/{Product}
      const folderPath = `reVendo/${userFolder}/${productFolder}`;

      // 3. Upload each image to Cloudinary in parallel
      await Promise.all(
        req.files.map(async (file, index) => {
          // Pre-optimize buffer with sharp for faster transfer
          const optimizedBuffer = await sharp(file.buffer)
            .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
            .jpeg({ quality: 85 })
            .toBuffer();

          const publicId = `image${index + 1}`;

          const result = await uploadBuffer(optimizedBuffer, {
            folder: folderPath,
            public_id: publicId,
            overwrite: true,
          });

          const thumbnailUrl = generateThumbnailUrl(result.secure_url);

          req.images.push({
            url: result.secure_url,
            thumbnailUrl,
            publicId: result.public_id,
          });
        })
      );

      return next();
    } catch (error) {
      console.error(
        "Cloudinary upload failed, falling back to local storage:",
        error
      );
      req.images = [];
      // Fall through to local storage below
    }
  }

  // Local storage fallback (or when Cloudinary credentials are not configured)
  const host = req.get("host");
  const baseUrl = process.env.BASE_URL || `http://${host}`;

  try {
    await Promise.all(
      req.files.map(async (file, index) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const fullFilename = `${uniqueSuffix}_full.jpg`;
        const thumbFilename = `${uniqueSuffix}_thumb.jpg`;

        // Full size image
        await sharp(file.buffer)
          .resize(1000, 1000, { fit: "inside", withoutEnlargement: true })
          .jpeg({ quality: 80 })
          .toFile(path.join(outputFolder, fullFilename));

        // Thumbnail preview
        await sharp(file.buffer)
          .resize(200, 200, { fit: "cover" })
          .jpeg({ quality: 50 })
          .toFile(path.join(outputFolder, thumbFilename));

        req.images.push({
          url: `${baseUrl}/uploads/${fullFilename}`,
          thumbnailUrl: `${baseUrl}/uploads/${thumbFilename}`,
        });
      })
    );

    next();
  } catch (error) {
    console.error("Image processing error:", error);
    return res.status(500).send({ error: "Could not process images." });
  }
};
