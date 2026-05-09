import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { flowers as allFlowers, wrappers } from '../data/flowers';
import { decodeBouquet } from '../utils/encoding';
import GlassCard from '../components/GlassCard';
import GlowButton from '../components/GlowButton';
import BouquetPreview from '../components/BouquetPreview';
import FlowerParticle from '../components/FlowerParticle';
import { Heart, Plus, Share2 } from 'lucide-react';

const ViewerPage = () => {
  const { encodedData } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (encodedData) {
      const decoded = decodeBouquet(encodedData);
      if (decoded && decoded.flowers) {
        const bouquetFlowers = decoded.flowers.map(id =>
          allFlowers.find(f => f.id === id)
        ).filter(Boolean);

        const wrapper = wrappers.find(w => w.id === decoded.wrapper) || wrappers[0];

        setData({ ...decoded, flowers: bouquetFlowers, wrapperObject: wrapper });
      } else {
        setError(true);
      }
    }
  }, [encodedData]);

  if (error) {
    return (
      <div className="min-h-screen w-full bg-primary flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-bold text-white/90 mb-4">Oops!</h1>
        <p className="text-white/50 mb-8">This bouquet link seems to be broken.</p>
        <GlowButton onClick={() => navigate('/')}>Create Your Own</GlowButton>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen w-full bg-primary relative overflow-hidden flex flex-col items-center py-12 px-6">
      <FlowerParticle count={10} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 w-full max-w-md flex flex-col items-center"
      >
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/40 uppercase tracking-[0.3em] text-sm mb-6"
        >
          A digital gift for you
        </motion.h2>

        {/* Bouquet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
          className="w-full"
        >
          <BouquetPreview
            selectedFlowers={data.flowers}
            wrapper={data.wrapperObject}
            letter={data.letter}
          />
        </motion.div>

        {/* Letter Card — directly below bouquet, like the reference */}
        {data.letter && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="w-full max-w-sm mt-4 px-2"
          >
            <div className="bg-white/95 rounded-2xl p-8 shadow-2xl border border-white/50 relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-3 right-3 text-accent-pink/20">
                <Heart size={24} />
              </div>

              <p className="text-gray-800 font-serif text-base leading-relaxed whitespace-pre-wrap">
                {data.letter}
              </p>

              <div className="mt-6 flex justify-end">
                <p className="text-gray-400 italic text-sm font-serif">Sincerely,</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12 flex flex-col items-center gap-6"
        >
          <div className="flex gap-4">
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("Link copied to clipboard!");
              }}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all flex items-center gap-2 text-sm"
            >
              <Share2 size={18} /> Copy Link
            </button>
            <button
              onClick={() => navigate('/builder')}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-all flex items-center gap-2 text-sm"
            >
              <Plus size={18} /> Create Your Own
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ViewerPage;
