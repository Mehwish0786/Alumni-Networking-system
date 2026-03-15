import React, { useEffect, useState } from "react";
import axios from "axios";
import socket from "../services/socket";
import ChatMessage from "../components/ChatMessage";
import { useLocation } from "react-router-dom";

const ChatPage = () => {

  const location = useLocation();

  const [alumni, setAlumni] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const [search, setSearch] = useState("");

  const currentUser = localStorage.getItem("userId");


  /* ================= FETCH ALUMNI ================= */

  useEffect(() => {

    axios.get("http://localhost:5000/api/alumni")
      .then(res => setAlumni(res.data))
      .catch(err => console.log(err));

  }, []);


  /* ================= JOIN ROOM ================= */

  useEffect(() => {

    if (currentUser) {

      socket.emit("join_room", currentUser);

    }

  }, [currentUser]);


  /* ================= RECEIVE MESSAGE ================= */

  useEffect(() => {

    socket.on("receive_message", (data) => {

      setMessages(prev => [...prev, data]);

    });

    return () => socket.off("receive_message");

  }, []);


  /* ================= DIRECTORY REDIRECT ================= */

  useEffect(() => {

    const params = new URLSearchParams(location.search);

    const userId = params.get("userId");

    if (userId) {

      const user = alumni.find(a => a._id === userId);

      if (user) setSelectedUser(user);

    }

  }, [location.search, alumni]);


  /* ================= LOAD CHAT ================= */

  const loadMessages = async (receiverId) => {

    const res = await axios.get(
      `http://localhost:5000/api/chat/${currentUser}/${receiverId}`
    );

    setMessages(res.data);

  };


  /* ================= SEND MESSAGE ================= */

  const sendMessage = () => {

    if (!newMessage.trim()) return;

    const messageData = {

      sender: currentUser,
      receiver: selectedUser._id,
      content: newMessage

    };

    socket.emit("send_message", messageData);

    setNewMessage("");

  };


  /* ================= SEARCH ================= */

  const filteredAlumni = alumni.filter(a =>

    a.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.regno?.toLowerCase().includes(search.toLowerCase()) ||
    a.company?.toLowerCase().includes(search.toLowerCase()) ||
    a.jobRole?.toLowerCase().includes(search.toLowerCase())

  );


  return (

    <div className="flex h-screen">

      {/* LEFT PANEL */}

      <div className="w-1/3 border-r bg-gray-50">

        <div className="p-4">

          <h2 className="text-xl font-bold mb-3">
            Alumni Chat
          </h2>

          <input
            type="text"
            placeholder="Search Alumni..."
            className="w-full border p-2 rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="overflow-y-auto h-[85vh]">

          {filteredAlumni.map((user) => (

            <div
              key={user._id}
              onClick={() => {

                setSelectedUser(user);
                loadMessages(user._id);

              }}
              className="flex items-center gap-3 p-4 hover:bg-gray-200 cursor-pointer"
            >

              <img
                src={user.profilePic || "https://via.placeholder.com/50"}
                alt=""
                className="w-10 h-10 rounded-full"
              />

              <div>

                <p className="font-semibold">{user.name}</p>

                <p className="text-sm text-gray-500">
                  {user.jobRole} • {user.company}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>


      {/* RIGHT PANEL */}

      <div className="w-2/3 flex flex-col">

        {selectedUser ? (

          <>

            {/* CHAT HEADER */}

            <div className="p-4 border-b flex items-center gap-3">

              <img
                src={selectedUser.profilePic || "https://via.placeholder.com/50"}
                alt=""
                className="w-10 h-10 rounded-full"
              />

              <div>

                <p className="font-semibold">
                  {selectedUser.name}
                </p>

                <p className="text-sm text-gray-500">
                  {selectedUser.jobRole} • {selectedUser.company}
                </p>

              </div>

            </div>


            {/* MESSAGES */}

            <div className="flex-1 p-4 overflow-y-auto bg-gray-100">

              {messages.map((msg, index) => (

                <ChatMessage
                  key={index}
                  message={msg}
                  currentUser={currentUser}
                />

              ))}

            </div>


            {/* INPUT */}

            <div className="p-4 border-t flex gap-2">

              <input
                type="text"
                placeholder="Type message..."
                className="flex-1 border p-2 rounded"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />

              <button
                onClick={sendMessage}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Send
              </button>

            </div>

          </>

        ) : (

          <div className="flex items-center justify-center h-full text-gray-400">
            Select an alumni to start chatting
          </div>

        )}

      </div>

    </div>

  );

};

export default ChatPage;