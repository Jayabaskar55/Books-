const express = require("express");
const router = express.Router();
const messageController = require("../controllers/messageController");

// User routes
router.post("/send", messageController.sendMessage);
router.get("/user/:email", messageController.getUserMessages);

// Admin routes
router.get("/users", messageController.getAllUsers);
router.get("/admin/user/:email", messageController.getMessagesByUser);
router.post("/reply/:msgId", messageController.replyToMessage);

module.exports = router;
