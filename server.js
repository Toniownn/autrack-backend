import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log("Cloudinary Name:", process.env.VITE_APP_CLOUDINARY_CLOUD_NAME);
console.log("Cloudinary Key:", process.env.VITE_APP_CLOUDINARY_API_KEY);
console.log("Cloudinary Secret:", process.env.VITE_APP_CLOUDINARY_API_SECRET);

// Delete Image Route
app.post("/delete-image", async (req, res) => {
  const { publicId } = req.body;

  if (!publicId) {
    return res.status(400).json({ error: "publicId is required" });
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId);
    res.json({ message: "Image deleted", result });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete image", details: err });
  }
});

app.get("/", (req, res) => {
  res.send("Cloudinary Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
