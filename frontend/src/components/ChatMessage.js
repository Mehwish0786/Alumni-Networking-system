import React from "react";

const ChatMessage = ({ message, currentUser }) => {

  const isMe = message.sender === currentUser;

  return (

    <div
      className={`flex mb-3 ${isMe ? "justify-end" : "justify-start"}`}
    >

      <div
        className={`px-4 py-2 rounded-lg max-w-xs ${
          isMe ? "bg-blue-600 text-white" : "bg-gray-200"
        }`}
      >

        <p>{message.content}</p>

        <span className="text-xs opacity-60">
          {new Date(message.createdAt).toLocaleTimeString()}
        </span>

      </div>

    </div>

  );

};

export default ChatMessage;