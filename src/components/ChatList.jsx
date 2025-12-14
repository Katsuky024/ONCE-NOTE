import React from 'react';
import './ChatList.css';

const ChatList = ({ chats, onSelectChat }) => {
  return (
    <div className="chat-list">
      <div className="chat-list-header">
        <h2>Mensajes</h2>
      </div>
      
      <div className="chats-container">
        {chats.map(chat => (
          <div 
            key={chat.id} 
            className="chat-item"
            onClick={() => onSelectChat(chat)}
          >
            <div className="chat-avatar">
              <img src={chat.avatar} alt={chat.name} />
              {chat.streak && (
                <span className="streak-indicator">🔥 {chat.streak}</span>
              )}
            </div>
            
            <div className="chat-info">
              <div className="chat-header">
                <h3>{chat.name}</h3>
                <span className="chat-time">{chat.lastMessageTime}</span>
              </div>
              
              <div className="chat-preview">
                <p>{chat.lastMessage}</p>
                {chat.unread > 0 && (
                  <span className="unread-count">{chat.unread}</span>
                )}
              </div>
              
              {chat.isGroup && (
                <div className="group-info">
                  <span>{chat.members} miembros</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;