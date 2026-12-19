import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { isAdmin } from "../middleware/adminAuth.js";
import {
  subscribeToPush,
  sendNotification,
  getNotifications,
  markAllAsRead,
  markOneAsRead,
  deleteNotification,
} from "../controllers/notification_control.js";

const notificationRouter = express.Router();

notificationRouter.post("/subscribe", verifyToken, subscribeToPush);
notificationRouter.get("/", verifyToken, getNotifications);
notificationRouter.post("/send", verifyToken, isAdmin, sendNotification);
notificationRouter.put("/mark-all-read", verifyToken, markAllAsRead);
notificationRouter.put("/:id/read", verifyToken, markOneAsRead);
notificationRouter.delete("/:id", verifyToken, isAdmin, deleteNotification);

export default notificationRouter;
