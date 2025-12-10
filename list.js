import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function listAllImages() {
  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      max_results: 500,
    });

    console.log("All images:");
    result.resources.forEach((img) => {
      console.log("Folder:", img.folder, "| Public ID:", img.public_id);
    });
  } catch (err) {
    console.error("Error:", err.message);
  }
}

listAllImages();
