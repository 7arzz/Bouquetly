import React from 'react';
import { motion } from 'framer-motion';

const GlowButton = ({ children, onClick, className = "", variant = "purple" }) => {
  const variants = {
    purple: "bg-accent-purple text-white glow-purple hover:bg-accent-purple/80",
    pink: "bg-accent-pink text-white glow-pink hover:bg-accent-pink/80",
    outline: "bg-transparent border border-white/20 hover:bg-white/10"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default GlowButton;
