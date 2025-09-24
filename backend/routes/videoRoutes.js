import express from "express";
import { upload } from "../middleware/upload.js";
import { uploadVideo, addReflection } from "../controllers/videoController.js";

const router = express.Router();

router.post("/upload", upload.single("video"), uploadVideo);
router.post("/:id/reflection", addReflection);

export default router;
