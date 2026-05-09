import React from 'react';

const GlassCard = ({ children, className = "", hover = false }) => {
  return (
    <div className={`glass rounded-3xl p-6 ${hover ? 'hover:border-white/40 transition-all duration-300' : ''} ${className}`}>
      {children}
    </div>
  );
};

export default GlassCard;
