import React from 'react';
import './Navbar.css';

const Navbar = ({ activeScreen, setActiveScreen, userPoints, userStreak }) => {
  const navItems = [
    { id: 'feed', icon: '📰', label: 'Feed' },
    { id: 'messages', icon: '💬', label: 'Mensajes' },
    { id: 'groups', icon: '👥', label: 'Grupos' },
    { id: 'points', icon: '💎', label: 'Tienda' },
    { id: 'profile', icon: '👤', label: 'Perfil' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-button ${activeScreen === item.id ? 'active' : ''}`}
            onClick={() => setActiveScreen(item.id)}
            aria-label={item.label}
            title={item.label}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.id === 'points' && (
              <span className="points-badge">{userPoints}</span>
            )}
            {item.id === 'messages' && (
              <span className="streak-badge">{userStreak}</span>
            )}
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;