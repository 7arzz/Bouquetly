import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { flowers, wrappers } from '../data/flowers';
import { encodeBouquet } from '../utils/encoding';
import GlassCard from '../components/GlassCard';
import GlowButton from '../components/GlowButton';
import FlowerCard from '../components/FlowerCard';
import BouquetPreview from '../components/BouquetPreview';
import { ArrowLeft, Send, Trash2, Palette } from 'lucide-react';

const BuilderPage = () => {
  const navigate = useNavigate();
  const [selectedFlowers, setSelectedFlowers] = useState([]);
  const [selectedWrapper, setSelectedWrapper] = useState(wrappers[0]);
  const [letter, setLetter] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const addFlower = (flower) => {
    if (selectedFlowers.length < 15) {
      setSelectedFlowers([...selectedFlowers, { ...flower, uniqueId: Date.now() }]);
    }
  };

  const removeLastFlower = () => {
    setSelectedFlowers(selectedFlowers.slice(0, -1));
  };

  const handleGenerate = () => {
    if (selectedFlowers.length === 0) return;
    
    setIsGenerating(true);
    const bouquetData = {
      flowers: selectedFlowers.map(f => f.id),
      wrapper: selectedWrapper.id,
      letter: letter
    };
    
    const encoded = encodeBouquet(bouquetData);
    
    setTimeout(() => {
      navigate(`/b/${encoded}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-primary p-4 md:p-8 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-6xl flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center text-white/50 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back
        </button>
        <h2 className="text-2xl font-bold text-glow text-accent-glow">Bouquet Builder</h2>
        <div className="w-20"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl flex-grow">
        {/* Left Panel: Picker */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4 text-white/90 flex items-center">
              <Palette className="w-5 h-5 mr-2 text-accent-pink" /> 1. Wrapper Style
            </h3>
            <div className="grid grid-cols-4 gap-3 mb-6">
              {wrappers.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setSelectedWrapper(w)}
                  className={`h-12 rounded-xl transition-all border-2 ${selectedWrapper.id === w.id ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  style={{ background: w.color }}
                  title={w.name}
                />
              ))}
            </div>

            <h3 className="text-lg font-semibold mb-4 text-white/90">2. Pick Flowers</h3>
            <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {flowers.map((flower) => (
                <FlowerCard 
                  key={flower.id} 
                  flower={flower} 
                  onClick={addFlower} 
                />
              ))}
            </div>
            <p className="text-white/40 text-xs mt-6 text-center italic">
              {selectedFlowers.length}/15 flowers added
            </p>
          </GlassCard>
        </div>

        {/* Center/Right Panel: Preview & Letter */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <GlassCard className="relative overflow-hidden min-h-[450px] md:min-h-[650px] flex items-center justify-center bg-gradient-to-b from-black/20 to-transparent">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-accent-purple/5 rounded-full blur-[120px]"></div>
            
            <BouquetPreview 
              selectedFlowers={selectedFlowers} 
              wrapper={selectedWrapper}
              letter={letter}
            />
            
            {selectedFlowers.length > 0 && (
              <button 
                onClick={removeLastFlower}
                className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-red-500/20 text-white/40 hover:text-red-400 rounded-full transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold mb-4 text-white/90">3. Write a digital letter</h3>
            <textarea
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              placeholder="Write your heart out..."
              className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent-purple/50 transition-all resize-none"
            />
            
            <div className="flex justify-end mt-6">
              <GlowButton 
                onClick={handleGenerate}
                disabled={selectedFlowers.length === 0 || isGenerating}
                className={`flex items-center ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isGenerating ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-2"
                  />
                ) : (
                  <Send className="w-5 h-5 mr-2" />
                )}
                {isGenerating ? "Creating..." : "Generate Link"}
              </GlowButton>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default BuilderPage;
