import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FeedScreen from './screens/FeedScreen';
import MessagesScreen from './screens/MessagesScreen';
import GroupsScreen from './screens/GroupsScreen';
import PointsScreen from './screens/PointsScreen';
import ProfileScreen from './screens/ProfileScreen';
import './App.css';

const App = () => {
  const [activeScreen, setActiveScreen] = useState('feed');
  const [currentUser, setCurrentUser] = useState({
    id: 'u1',
    name: 'John Doe',
    avatar: 'https://via.placeholder.com/150',
    points: 150,
    streak: 5
  });

  const renderScreen = () => {
    switch(activeScreen) {
      case 'feed':
        return <FeedScreen />;
      case 'messages':
        return <MessagesScreen />;
      case 'groups':
        return <GroupsScreen />;
      case 'points':
        return <PointsScreen />;
      case 'profile':
        return <ProfileScreen user={currentUser} />;
      default:
        return <FeedScreen />;
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen} 
        userPoints={currentUser.points}
        userStreak={currentUser.streak}
      />
      <main className="main-content">
        {renderScreen()}
      </main>
    </div>
  );
};

export default App;