import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlowButton from '../components/GlowButton';
import FlowerParticle from '../components/FlowerParticle';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-height-screen w-full flex flex-col items-center justify-center px-6 overflow-hidden">
      <FlowerParticle />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center max-w-2xl"
      >
        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-accent-purple via-accent-pink to-accent-glow bg-clip-text text-transparent text-glow"
        >
          Bouquetly
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-white/60 text-lg md:text-xl mb-12 leading-relaxed"
        >
          Create digital bouquets filled with your feelings. <br className="hidden md:block" /> 
          Pick flowers, write a letter, and share your heart.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
        >
          <GlowButton 
            onClick={() => navigate('/builder')}
            className="text-lg py-4 px-12"
          >
            Start Building
          </GlowButton>
        </motion.div>
      </motion.div>

      {/* Hero visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute bottom-[-10%] md:bottom-[-20%] w-full h-[60%] bg-gradient-to-t from-accent-purple/40 to-transparent blur-[100px]"
      />
    </div>
  );
};

export default LandingPage;
