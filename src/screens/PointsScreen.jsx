import React, { useState } from 'react';
import PointsChart from '../components/PointsChart';
import RewardItem from '../components/RewardItem';
import './PointsScreen.css';

const PointsScreen = () => {
  const [userPoints, setUserPoints] = useState(150);
  const [streak, setStreak] = useState(7);

  // Sample data for streak history
  const streakHistory = [
    { date: '2024-05-25', streak: 1 },
    { date: '2024-05-26', streak: 2 },
    { date: '2024-05-27', streak: 3 },
    { date: '2024-05-28', streak: 4 },
    { date: '2024-05-29', streak: 5 },
    { date: '2024-05-30', streak: 6 },
    { date: '2024-05-31', streak: 7 },
  ];

  // Sample data for rewards
  const rewards = [
    {
      id: 'r1',
      name: 'Promoción de Perfil',
      description: 'Destaca tu perfil por 7 días',
      cost: 50,
      icon: '👑'
    },
    {
      id: 'r2',
      name: 'Doble Puntos',
      description: 'Gana el doble de puntos por 24 horas',
      cost: 75,
      icon: '⚡'
    },
    {
      id: 'r3',
      name: 'Fondo Premium',
      description: 'Fondo exclusivo para tu perfil',
      cost: 25,
      icon: '🎨'
    },
    {
      id: 'r4',
      name: 'Icono Especial',
      description: 'Icono distintivo en chats',
      cost: 40,
      icon: '⭐'
    }
  ];

  const handleRedeem = (rewardId, cost) => {
    if (userPoints >= cost) {
      setUserPoints(prev => prev - cost);
      alert(`¡Canjeaste ${rewards.find(r => r.id === rewardId)?.name}!`);
    } else {
      alert('No tienes suficientes puntos');
    }
  };

  return (
    <div className="points-screen">
      <div className="points-header">
        <div className="points-summary">
          <h2>Tienda de Puntos</h2>
          <div className="current-points">
            <span className="points-value">{userPoints}</span>
            <span className="points-label">puntos</span>
          </div>
        </div>
        
        <div className="streak-info">
          <div className="streak-value">🔥 {streak}</div>
          <div className="streak-label">días de racha</div>
        </div>
      </div>
      
      <div className="points-chart-section">
        <h3>Historial de Racha</h3>
        <PointsChart streakHistory={streakHistory} />
      </div>
      
      <div className="rewards-section">
        <h3>Recompensas Disponibles</h3>
        <div className="rewards-container">
          {rewards.map(reward => (
            <RewardItem 
              key={reward.id} 
              reward={reward} 
              onRedeem={handleRedeem} 
              userPoints={userPoints}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PointsScreen;