import React, { useEffect, useState, useContext, useRef } from "react";
import socket from "../services/socket";
import ChatMessage from "../components/ChatMessage";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

const ChatPage = () => {
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const [chatUsers, setChatUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [search, setSearch] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  
  const messagesEndRef = useRef(null);
  
  const currentUser = user?._id;

  /* ================= FETCH CHAT USERS ================= */
  useEffect(() => {
    if(!currentUser) return;
    
    api.get("/users/chat-users")
      .then(res => setChatUsers(res.data))
      .catch(err => console.error("Failed to fetch chat users:", err));
      
  }, [currentUser]);

  /* ================= SOCKET CONNECTIONS ================= */
  useEffect(() => {
    if (currentUser) {
      // Connect specifically for message rooms
      socket.emit("join_room", currentUser);
      
      // Tell server we are officially online globally
      socket.emit("register_user", currentUser);

      // Listen to newly online users
      socket.on("online_users", (users) => {
        setOnlineUsers(users);
      });
      
      // Listen for incoming messages
      socket.on("receive_message", (data) => {
        setMessages(prev => [...prev, data]);
      });
    }

    return () => {
      socket.off("receive_message");
      socket.off("online_users");
    };
  }, [currentUser]);

  /* ================= DIRECTORY REDIRECT CHECK ================= */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const userId = params.get("userId");

    if (userId && chatUsers.length > 0) {
      const targetUser = chatUsers.find(u => u._id === userId);
      if (targetUser) {
        setSelectedUser(targetUser);
        loadMessages(targetUser._id);
      }
    }
  }, [location.search, chatUsers]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  /* ================= LOAD CHAT ================= */
  const loadMessages = async (receiverId) => {
    try {
      const { data } = await api.get(`/chat/${currentUser}/${receiverId}`);
      setMessages(data);
    } catch (err) {
      console.error("Failed to load messages", err);
    }
  };

  /* ================= SEND MESSAGE ================= */
  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return;

    const messageData = {
      sender: currentUser,
      receiver: selectedUser._id,
      content: newMessage
    };

    try {
      // Emit strictly over socket so both sides get it instantly 
      // (The server handles persisting it to MongoDB inside the socket handler to prevent duplicates)
      socket.emit("send_message", messageData);
      setNewMessage("");
    } catch(err) {
      console.error("Failed to emit", err);
    }
  };

  /* ================= SEARCH ================= */
  const filteredUsers = chatUsers.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.company?.toLowerCase().includes(search.toLowerCase()) ||
    u.jobTitle?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-white">
      {/* LEFT PANEL */}
      <div className="w-1/3 border-r flex flex-col bg-gray-50">
        <div className="p-4 bg-white border-b shadow-sm z-10">
          <h2 className="text-xl font-bold mb-3 text-gray-900">Connections</h2>
          <input
            type="text"
            placeholder="Search connections..."
            className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="overflow-y-auto flex-1 p-2 space-y-1">
          {filteredUsers.map((u) => {
            const isOnline = onlineUsers.includes(u._id);
            return (
              <div
                key={u._id}
                onClick={() => {
                  setSelectedUser(u);
                  loadMessages(u._id);
                }}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${
                  selectedUser?._id === u._id 
                    ? "bg-blue-50 border border-blue-100" 
                    : "hover:bg-gray-100 border border-transparent"
                }`}
              >
                <div className="relative">
                  <img
                    src={u.profileImage || "https://via.placeholder.com/50"}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover border bg-white"
                  />
                  {isOnline && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                </div>

                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-gray-900 truncate">{u.name}</p>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                      {u.role}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {u.role === 'Student' ? u.department : u.jobTitle || u.company}
                  </p>
                </div>
              </div>
            );
          })}
          {filteredUsers.length === 0 && (
            <p className="text-center text-gray-500 mt-10 text-sm">No connections found.</p>
          )}
        </div>
      </div>


      {/* RIGHT PANEL */}
      <div className="w-2/3 flex flex-col bg-slate-50 relative">
        {selectedUser ? (
          <>
            {/* CHAT HEADER */}
            <div className="px-6 py-4 border-b bg-white flex items-center gap-4 shadow-sm z-10">
              <div className="relative">
                <img
                  src={selectedUser.profileImage || "https://via.placeholder.com/50"}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover shadow-sm bg-white"
                />
                {onlineUsers.includes(selectedUser._id) && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                )}
              </div>

              <div>
                <p className="font-bold text-gray-900 text-lg">
                  {selectedUser.name}
                </p>
                <p className="text-sm text-blue-600 font-medium flex items-center gap-1">
                  {onlineUsers.includes(selectedUser._id) ? "Online now" : "Offline"}
                </p>
              </div>
            </div>

            {/* MESSAGES */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <p>No messages yet. Say hi! 👋</p>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <ChatMessage
                    key={index}
                    message={msg}
                    currentUser={currentUser}
                  />
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* INPUT */}
            <div className="p-4 border-t bg-white">
              <div className="flex gap-3 max-w-4xl mx-auto">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 border border-gray-300 p-3 rounded-full outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                />
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-blue-600 text-white font-bold px-6 py-3 rounded-full hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  Send
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 bg-slate-50">
             <div className="w-24 h-24 mb-6 text-gray-300">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.486 2 2 5.589 2 10c0 2.908 1.898 5.515 5 6.934V22l5.34-4.005C12.213 17.98 12.107 18 12 18c5.514 0 10-3.589 10-8s-4.486-8-10-8zm0 14c-.381 0-.756-.024-1.126-.071L7 18.887v-2.736C4.544 14.939 4 12.604 4 10c0-3.309 3.589-6 8-6s8 2.691 8 6-3.589 6-8 6z"></path><path d="M10 9h4v2h-4zm-3 0h2v2H7zm6 0h2v2h-2z"></path></svg>
             </div>
             <p className="text-xl font-medium text-gray-500">Select a connection to start chatting</p>
             <p className="text-sm mt-2 text-gray-400">Your network awaits.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;