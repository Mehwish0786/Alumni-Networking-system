const Message = require("../models/Message");

/* SEND MESSAGE */

exports.sendMessage = async (req, res) => {

  try {

    const { sender, receiver, message } = req.body;

    const newMessage = new Message({
      sender,
      receiver,
      message
    });

    await newMessage.save();

    res.status(201).json(newMessage);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};



/* GET CHAT BETWEEN USERS */

exports.getMessages = async (req, res) => {

  try {

    const { senderId, receiverId } = req.params;

    const messages = await Message.find({

      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId }
      ]

    }).sort({ createdAt: 1 });

    res.json(messages);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};