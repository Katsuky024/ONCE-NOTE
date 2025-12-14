import React from 'react';
import './FloatingActionBtn.css';

const FloatingActionBtn = ({ onClick }) => {
  return (
    <button className="floating-action-btn" onClick={onClick}>
      <span className="btn-icon">+</span>
    </button>
  );
};

export default FloatingActionBtn;