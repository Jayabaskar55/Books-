// controllers/messageController.js
const Message = require("../models/Message");

// User sends message
exports.sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newMessage = new Message({ name, email, message });
    await newMessage.save();
    res.status(201).json({ message: "Message sent successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send message", error: err });
  }
};

// User: get their messages only
exports.getUserMessages = async (req, res) => {
  try {
    const { email } = req.params;
    const messages = await Message.find({ email }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch messages", error: err });
  }
};

// Admin: get messages of a single user
exports.getMessagesByUser = async (req, res) => {
  try {
    const { email } = req.params;
    const messages = await Message.find({ email }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch messages", error: err });
  }
};

// Admin: reply to a message
exports.replyToMessage = async (req, res) => {
  try {
    const { msgId } = req.params;
    const { reply } = req.body;

    const message = await Message.findById(msgId);
    if (!message) return res.status(404).json({ message: "Message not found" });

    message.reply = reply;
    await message.save();

    res.json({ message: "Reply sent successfully", data: message });
  } catch (err) {
    res.status(500).json({ message: "Failed to send reply", error: err });
  }
};

// Admin: get list of users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await Message.distinct("email");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users", error: err });
  }
};
