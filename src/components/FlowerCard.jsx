import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';

const FlowerCard = ({ flower, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(flower)}
      className="cursor-pointer"
    >
      <GlassCard className="flex flex-col items-center p-4 h-full" hover>
        <img 
          src={flower.image} 
          alt={flower.name} 
          className="w-20 h-20 object-contain mb-3 drop-shadow-lg"
        />
        <h3 className="text-sm font-medium text-white/90">{flower.name}</h3>
        <p className="text-[10px] text-white/50 uppercase tracking-widest mt-1">{flower.meaning}</p>
      </GlassCard>
    </motion.div>
  );
};

export default FlowerCard;
