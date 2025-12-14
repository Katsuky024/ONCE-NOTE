import React, { useState } from 'react';
import GroupCard from '../components/GroupCard';
import './GroupsScreen.css';

const GroupsScreen = () => {
  const [groups, setGroups] = useState([
    {
      id: 'g1',
      name: 'Fotografía de Naturaleza',
      coverUrl: 'https://picsum.photos/600/300?random=7',
      memberCount: 120,
      description: 'Comparte tus mejores fotos de la naturaleza y aprende técnicas de fotografía.',
      isMember: true
    },
    {
      id: 'g2',
      name: 'Cocina Vegana',
      coverUrl: 'https://picsum.photos/600/300?random=8',
      memberCount: 85,
      description: 'Recetas, consejos y trucos para una cocina vegana deliciosa.',
      isMember: true
    },
    {
      id: 'g3',
      name: 'Aprendiendo Japonés',
      coverUrl: 'https://picsum.photos/600/300?random=9',
      memberCount: 210,
      description: 'Grupo para practicar japonés y aprender cultura japonesa.',
      isMember: false
    },
    {
      id: 'g4',
      name: 'Senderismo Aventura',
      coverUrl: 'https://picsum.photos/600/300?random=10',
      memberCount: 65,
      description: 'Organizamos salidas de senderismo y compartimos rutas.',
      isMember: false
    }
  ]);

  const toggleMembership = (groupId) => {
    setGroups(groups.map(group => 
      group.id === groupId 
        ? { ...group, isMember: !group.isMember } 
        : group
    ));
  };

  return (
    <div className="groups-screen">
      <div className="groups-header">
        <h2>Comunidades</h2>
        <button className="create-group-btn">+ Crear Grupo</button>
      </div>
      
      <div className="groups-container">
        {groups.map(group => (
          <GroupCard 
            key={group.id} 
            group={group} 
            onToggleMembership={toggleMembership} 
          />
        ))}
      </div>
    </div>
  );
};

export default GroupsScreen;