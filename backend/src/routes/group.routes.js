import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { createGroup, getUserGroups, sendGroupMessage, getGroupMessages } from "../controllers/group.controller.js";
import multer from "multer";
const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/create", protectRoute, createGroup);
router.get("/", protectRoute, getUserGroups);
router.post("/send/:groupId", protectRoute, upload.single("image"), sendGroupMessage);
router.get("/:groupId", protectRoute, getGroupMessages);

export default router;
