import React from 'react';
import './GroupCard.css';

const GroupCard = ({ group, onToggleMembership }) => {
  return (
    <div className="group-card">
      <div className="group-cover">
        <img src={group.coverUrl} alt={group.name} />
      </div>
      
      <div className="group-info">
        <h3>{group.name}</h3>
        <p className="group-description">{group.description}</p>
        <div className="group-stats">
          <span>{group.memberCount} miembros</span>
        </div>
      </div>
      
      <div className="group-actions">
        <button 
          className={`join-btn ${group.isMember ? 'leave' : 'join'}`}
          onClick={() => onToggleMembership(group.id)}
        >
          {group.isMember ? 'Salir del grupo' : 'Unirse'}
        </button>
        <button className="chat-btn">💬 Chat</button>
      </div>
    </div>
  );
};

export default GroupCard;