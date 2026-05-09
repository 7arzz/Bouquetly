import React from 'react';
import { motion } from 'framer-motion';

const BouquetWrapper = ({ wrapper, children }) => {
  if (!wrapper) return children;

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Back layer of wrapper */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="absolute bottom-0 w-64 h-80 rounded-t-full opacity-40 blur-sm"
        style={{ background: wrapper.color }}
      />
      
      {/* Main wrapper body */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Flowers go here */}
        <div className="relative z-20 mb-[-40px]">
          {children}
        </div>

        {/* Front Wrapper Shape */}
        <div className="relative w-48 h-64 overflow-hidden" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 80% 100%, 20% 100%)' }}>
          <div 
            className="w-full h-full opacity-90 border-t border-white/20 shadow-inner"
            style={{ background: wrapper.color }}
          >
            {/* Subtle texture/lines */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,transparent_20%,#fff_20%,#fff_22%,transparent_22%,transparent_70%,#fff_70%,#fff_72%,transparent_72%)] bg-[length:20px_20px]"></div>
          </div>
        </div>

        {/* Ribbon */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="absolute bottom-12 z-30 flex flex-col items-center"
        >
          {/* Bow */}
          <div className="flex gap-1 mb-[-4px]">
            <div className="w-6 h-6 rounded-full border-2" style={{ backgroundColor: wrapper.ribbon, borderColor: 'rgba(255,255,255,0.2)' }}></div>
            <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: 'white' }}></div>
            <div className="w-6 h-6 rounded-full border-2" style={{ backgroundColor: wrapper.ribbon, borderColor: 'rgba(255,255,255,0.2)' }}></div>
          </div>
          {/* Ribbon Center */}
          <div className="w-4 h-4 rounded-sm rotate-45 shadow-lg" style={{ backgroundColor: wrapper.ribbon }}></div>
          {/* Ribbon Tails */}
          <div className="flex gap-4 mt-[-4px]">
            <div className="w-2 h-10 rounded-b-full rotate-[15deg] origin-top" style={{ backgroundColor: wrapper.ribbon }}></div>
            <div className="w-2 h-10 rounded-b-full rotate-[-15deg] origin-top" style={{ backgroundColor: wrapper.ribbon }}></div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BouquetWrapper;
