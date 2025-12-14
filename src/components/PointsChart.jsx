import React from 'react';
import './PointsChart.css';

const PointsChart = ({ streakHistory }) => {
  // Get the last 7 days of data
  const recentData = streakHistory.slice(-7);

  // Find the maximum streak value for scaling
  const maxStreak = Math.max(...recentData.map(item => item.streak), 1);

  return (
    <div className="points-chart">
      <div className="chart-container">
        {recentData.map((day, index) => {
          // Calculate the height percentage based on the streak value
          const heightPercentage = (day.streak / maxStreak) * 100;
          
          return (
            <div key={index} className="chart-bar-container">
              <div 
                className="chart-bar"
                style={{ height: `${heightPercentage}%` }}
              >
                <span className="bar-value">{day.streak}</span>
              </div>
              <div className="bar-label">
                {new Date(day.date).toLocaleDateString('es-ES', { weekday: 'short' })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PointsChart;