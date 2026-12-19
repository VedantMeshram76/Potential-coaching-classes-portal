import * as webpush from "web-push";

import Notification from "../models/Notification.js";
import PushSubscription from "../models/PushSubscription.js";

// Configure VAPID keys from Backend/.env
if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_EMAIL || "mailto:potential.coaching.classes.2020@gmail.com",
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

// POST /api/notifications/subscribe (Logged-in users)
export const subscribeToPush = async (req, res) => {
  try {
    const { subscription } = req.body;
    console.log("SUBSCRIBE HIT:", subscription?.endpoint);

    if (
      !subscription?.endpoint ||
      !subscription?.keys?.p256dh ||
      !subscription?.keys?.auth
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid push subscription object",
      });
    }

    await PushSubscription.findOneAndUpdate(
      { endpoint: subscription.endpoint },
      {
        endpoint: subscription.endpoint,
        keys: subscription.keys,
        userId: req.userId || null,
      },
      { upsert: true, new: true }
    );

    res.status(201).json({
      success: true,
      message: "Device subscribed to push notifications!",
    });
  } catch (error) {
    console.error("Error in subscribeToPush:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/notifications/send (Admin only)
export const sendNotification = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty",
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message cannot exceed 2000 characters",
      });
    }

    const notification = await Notification.create({
      message: message.trim(),
      senderName: "Admin",
      readBy: [req.userId], 
    });


    let sentCount = 0;
    let totalDevices = 0;

    if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
      const subscriptions = await PushSubscription.find();
      totalDevices = subscriptions.length;

      const payload = JSON.stringify({
        title: "Potential Coaching Classes",
        body: message.trim(),
        url: "/notifications",
      });

      const results = await Promise.allSettled(
        subscriptions.map((sub) =>
          webpush
            .sendNotification(
              { endpoint: sub.endpoint, keys: sub.keys },
              payload
            )
            .catch(async (err) => {
              console.log("PUSH FAILED:", err.statusCode, err.body || err.message);
              // Remove expired/unsubscribed devices automatically
              if (err.statusCode === 404 || err.statusCode === 410) {
                await PushSubscription.deleteOne({ _id: sub._id });
              }
              throw err;
            })
        )
      );

      sentCount = results.filter((r) => r.status === "fulfilled").length;
    }

    res.status(201).json({
      success: true,
      message: "Notification sent to all students!",
      notification,
      pushStats: { sentCount, totalDevices },
    });
  } catch (error) {
    console.error("Error in sendNotification:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/notifications (Logged-in users)
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });

    const formatted = notifications.map((item) => ({
      _id: item._id,
      message: item.message,
      senderName: item.senderName,
      createdAt: item.createdAt,
      isRead: req.userId
        ? item.readBy.some((id) => id.toString() === req.userId.toString())
        : false,
    }));

    res.status(200).json({
      success: true,
      notifications: formatted,
    });
  } catch (error) {
    console.error("Error in getNotifications:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/notifications/mark-all-read (Logged-in users)
export const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { readBy: { $ne: req.userId } },
      { $addToSet: { readBy: req.userId } }
    );

    res.status(200).json({
      success: true,
      message: "All notifications marked as read",
    });
  } catch (error) {
    console.error("Error in markAllAsRead:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/notifications/:id/read (Mark single notification read when clicked)
export const markOneAsRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, {
      $addToSet: { readBy: req.userId },
    });

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/notifications/:id (Admin only)
export const deleteNotification = async (req, res) => {
  try {
    const deleted = await Notification.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res.status(200).json({ success: true, message: "Notification deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
