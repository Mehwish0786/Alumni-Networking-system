const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getMessages,
  getUnreadCount
} = require("../controllers/chatController");

router.post("/send", sendMessage);

router.get("/unread/:userId", getUnreadCount);

router.get("/:senderId/:receiverId", getMessages);

module.exports = router;