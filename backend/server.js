const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const { connectDB } = require("./config/db");

dotenv.config({ path: __dirname + '/.env' });

/* ================= DATABASE ================= */

connectDB();

/* ================= APP SETUP ================= */

const app = express();
const server = http.createServer(app);

/* ================= SOCKET.IO ================= */

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

/* ================= MIDDLEWARE ================= */

app.use(cors());
app.use(express.json());

/* ================= ROUTES ================= */

// Authentication Routes
app.use("/api/auth", require("./routes/authRoutes"));

// Users
app.use("/api/users", require("./routes/userRoutes"));

// Alumni Directory
app.use("/api/alumni", require("./routes/alumniRoutes"));

// Events
app.use("/api/events", require("./routes/eventRoutes"));

// Jobs
app.use("/api/jobs", require("./routes/jobRoutes"));

// Chat API Routes
app.use("/api/chat", require("./routes/chatRoutes"));

/* ================= SOCKET CHAT SYSTEM ================= */

const Message = require("./models/Message");

// Track online users mapping: { userId: socketId }
let onlineUsers = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  /* USER LOGS IN / JOINS APP */
  socket.on("register_user", (userId) => {
    onlineUsers[userId] = socket.id;
    io.emit("online_users", Object.keys(onlineUsers));
    console.log("Online tracking:", onlineUsers);
  });

  /* JOIN USER ROOM FOR CHAT */
  socket.on("join_room", (userId) => {
    socket.join(userId);
    console.log("User joined room:", userId);
  });

  /* SEND MESSAGE */
  socket.on("send_message", async (data) => {
    try {
      const { sender, receiver, content } = data;
      const newMessage = await Message.create({ sender, receiver, content });

      // Send to distinct receiver and back to sender room
      io.to(receiver).emit("receive_message", newMessage);
      io.to(sender).emit("receive_message", newMessage);

    } catch (error) {
      console.error("Message sending error:", error);
    }
  });

  /* DISCONNECT */
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    
    // Remove user from online Users map
    const userId = Object.keys(onlineUsers).find(key => onlineUsers[key] === socket.id);
    if(userId) {
      delete onlineUsers[userId];
      io.emit("online_users", Object.keys(onlineUsers));
    }
  });
});

/* ================= BASIC ROUTE ================= */

app.get("/", (req, res) => {
  res.send("Vignan Alumni Portal API running...");
});

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});