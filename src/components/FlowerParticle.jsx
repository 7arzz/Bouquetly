import React from 'react';
import { motion } from 'framer-motion';

const FlowerParticle = ({ count = 15 }) => {
  const particles = Array.from({ length: count });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: window.innerHeight + 100,
            opacity: 0,
            rotate: 0 
          }}
          animate={{ 
            y: -100,
            opacity: [0, 0.4, 0.4, 0],
            rotate: 360,
            x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 100}px)`
          }}
          transition={{ 
            duration: 10 + Math.random() * 20, 
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear"
          }}
          className="absolute text-accent-pink/20 text-4xl"
        >
          🌸
        </motion.div>
      ))}
      
      {/* Blurred background glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-purple/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent-pink/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
    </div>
  );
};

export default FlowerParticle;
