import React, { useState } from 'react';
import ChatList from '../components/ChatList';
import ChatView from '../components/ChatView';
import './MessagesScreen.css';

const MessagesScreen = () => {
  const [selectedChat, setSelectedChat] = useState(null);

  // Sample data for chats
  const chats = [
    {
      id: 'chat1',
      name: 'Grupo de Fotografía',
      isGroup: true,
      avatar: 'https://picsum.photos/200/200?random=5',
      lastMessage: '¡Qué buenas fotos!',
      lastMessageTime: '10:30 AM',
      unread: 2,
      members: 12
    },
    {
      id: 'chat2',
      name: 'María López',
      isGroup: false,
      avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
      lastMessage: '¿Vas al evento mañana?',
      lastMessageTime: '9:45 AM',
      unread: 0,
      streak: 7
    },
    {
      id: 'chat3',
      name: 'Carlos Pérez',
      isGroup: false,
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
      lastMessage: 'Gracias por la ayuda',
      lastMessageTime: 'Yesterday',
      unread: 1,
      streak: 14
    },
    {
      id: 'chat4',
      name: 'Club de Lectura',
      isGroup: true,
      avatar: 'https://picsum.photos/200/200?random=6',
      lastMessage: 'Nuevo libro elegido',
      lastMessageTime: 'Yesterday',
      unread: 0,
      members: 24
    }
  ];

  // Sample data for messages in a chat
  const sampleMessages = [
    {
      id: 'msg1',
      senderId: 'u1',
      senderName: 'You',
      text: '¡Hola! ¿Cómo estás?',
      timestamp: '2024-06-01T10:00:00Z',
      isOwn: true
    },
    {
      id: 'msg2',
      senderId: 'u2',
      senderName: 'Maria',
      text: '¡Bien! ¿Y tú?',
      timestamp: '2024-06-01T10:02:00Z',
      isOwn: false
    },
    {
      id: 'msg3',
      senderId: 'u1',
      senderName: 'You',
      text: 'Muy bien también. ¿Te gustaría salir hoy?',
      timestamp: '2024-06-01T10:03:00Z',
      isOwn: true
    },
    {
      id: 'msg4',
      senderId: 'u2',
      senderName: 'Maria',
      text: 'Claro, ¿a qué hora?',
      timestamp: '2024-06-01T10:05:00Z',
      isOwn: false
    }
  ];

  return (
    <div className="messages-screen">
      {selectedChat ? (
        <ChatView 
          chat={selectedChat} 
          messages={sampleMessages} 
          onBack={() => setSelectedChat(null)} 
        />
      ) : (
        <ChatList 
          chats={chats} 
          onSelectChat={setSelectedChat} 
        />
      )}
    </div>
  );
};

export default MessagesScreen;