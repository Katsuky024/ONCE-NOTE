import React, { useState, useRef, useEffect } from 'react';
import './ChatView.css';

const ChatView = ({ chat, messages, onBack }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;
    
    // In a real app, this would send the message via API
    console.log('Sending message:', newMessage);
    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-view">
      <div className="chat-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="chat-info">
          <img src={chat.avatar} alt={chat.name} className="chat-avatar" />
          <div className="chat-details">
            <h3>{chat.name}</h3>
            {chat.streak && (
              <div className="streak-info">
                <span>🔥 Racha: {chat.streak} días</span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="messages-container">
        {messages.map(message => (
          <div 
            key={message.id} 
            className={`message-bubble ${message.isOwn ? 'own-message' : 'other-message'}`}
          >
            {!message.isOwn && !message.isSystem && (
              <img 
                src={chat.avatar} 
                alt={message.senderName} 
                className="message-sender-avatar"
              />
            )}
            <div className="message-content">
              {!message.isOwn && !message.isSystem && (
                <div className="message-sender">{message.senderName}</div>
              )}
              <div className="message-text">{message.text}</div>
              <div className="message-time">{formatDate(message.timestamp)}</div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="message-input-container">
        <textarea
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Escribe un mensaje..."
          className="message-input"
        />
        <button 
          onClick={handleSendMessage} 
          disabled={!newMessage.trim()}
          className="send-button"
        >
          ↗️
        </button>
      </div>
    </div>
  );
};

export default ChatView;