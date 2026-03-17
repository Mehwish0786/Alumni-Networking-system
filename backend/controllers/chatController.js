const Message = require('../models/Message');
const { Op } = require('sequelize');

/* SEND MESSAGE */
exports.sendMessage = async (req, res) => {
  try {
    const { sender, receiver, content } = req.body;
    const newMessage = await Message.create({ sender, receiver, content });
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* GET CHAT BETWEEN USERS */
exports.getMessages = async (req, res) => {
  try {
    const { senderId, receiverId } = req.params;

    // Mark messages from the other user as read
    await Message.update(
      { isRead: true },
      {
        where: {
          sender: receiverId,
          receiver: senderId,
          isRead: false,
        },
      }
    );

    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { sender: senderId, receiver: receiverId },
          { sender: receiverId, receiver: senderId },
        ],
      },
      order: [['createdAt', 'ASC']],
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* GET UNREAD COUNT */
exports.getUnreadCount = async (req, res) => {
  try {
    const { userId } = req.params;
    const unreadCount = await Message.count({
      where: {
        receiver: userId,
        isRead: false,
      },
    });
    res.json({ unreadCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};