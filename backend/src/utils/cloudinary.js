"use strict";

const { Readable } = require("node:stream");
const cloudinary = require("cloudinary").v2;
const { ALLOWED_IMAGE_FORMATS } = require("../constants");
const { getEnv } = require("../config/env");

let isConfigured = false;
const ensureConfigured = () => {
  if (isConfigured) return;
  const env = getEnv();
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  isConfigured = true;
};

/**
 * Upload an image buffer to Cloudinary using Node's native Readable stream.
 */
const uploadImageBuffer = async (buffer, folder = "dev_lithium/products") => {
  ensureConfigured();
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        allowed_formats: ALLOWED_IMAGE_FORMATS,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

/**
 * Extract Cloudinary publicId only when URL matches res.cloudinary.com/<cloud_name>/...
 */
const extractCloudinaryPublicId = (url) => {
  if (!url || typeof url !== "string") return null;
  try {
    const parsed = new URL(url);
    const { CLOUDINARY_CLOUD_NAME } = getEnv();
    if (
      parsed.protocol !== "https:" ||
      parsed.hostname !== "res.cloudinary.com" ||
      (CLOUDINARY_CLOUD_NAME && !parsed.pathname.startsWith(`/${CLOUDINARY_CLOUD_NAME}/`))
    ) {
      return null;
    }

    const urlParts = parsed.pathname.split("/");
    const uploadIdx = urlParts.indexOf("upload");
    if (uploadIdx === -1) return null;

    const afterUpload = urlParts.slice(uploadIdx + 1);
    const publicIdParts = /^v\d+$/.test(afterUpload[0])
      ? afterUpload.slice(1)
      : afterUpload;
    const publicId = publicIdParts.join("/").replace(/\.[^/.]+$/, "");
    return publicId || null;
  } catch {
    return null;
  }
};

/**
 * Delete a single image from Cloudinary by publicId.
 */
const deleteImage = async (publicId) => {
  ensureConfigured();
  try {
    return await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  } catch (error) {
    console.error("[ERROR] Cloudinary delete failed:", error.message);
    throw error;
  }
};

/**
 * Best-effort cleanup for a list of Cloudinary asset URLs.
 */
const cleanupCloudinaryUrls = async (urls) => {
  const uniqueUrls = [...new Set((urls || []).filter(Boolean))];
  for (const url of uniqueUrls) {
    const publicId = extractCloudinaryPublicId(url);
    if (!publicId) continue;
    try {
      await deleteImage(publicId);
    } catch (err) {
      console.warn("[WARN] Cloudinary cleanup skipped:", err.message);
    }
  }
};

module.exports = {
  uploadImageBuffer,
  extractCloudinaryPublicId,
  cleanupCloudinaryUrls,
};
