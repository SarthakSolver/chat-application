import express from "express";
import multer from "multer";
import cloudinary from "../lib/cloudinary.js";

const router = express.Router();
const upload = multer({ dest: "temp/" });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "auto",
    });

    return res.json({ url: result.secure_url });
  } catch (error) {
    return res.status(500).json({ message: "Upload failed", error });
  }
});

export default router;
