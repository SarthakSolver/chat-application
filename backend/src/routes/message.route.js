import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { sendMessage, getMessages } from "../controllers/message.controller.js";
import { getUsersForSidebar } from "../controllers/user.controller.js";

const router = express.Router();

//  Get users for sidebar
router.get("/users", protectRoute, getUsersForSidebar);

//  Get messages with a specific user
router.get("/:id", protectRoute, getMessages);

// Send a message
router.post("/send/:id", protectRoute, sendMessage);

export default router;
