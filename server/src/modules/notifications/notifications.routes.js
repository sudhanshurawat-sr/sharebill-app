import express from "express";
import { protect } from "../../middleware/auth.middleware.js";
import {
  handleGetNotifications,
  handleMarkAsRead,
} from "./notifications.controller.js";
const router = express.Router();

router.get("/", protect, handleGetNotifications);
router.put("/:id/read", protect, handleMarkAsRead);

export default router;
