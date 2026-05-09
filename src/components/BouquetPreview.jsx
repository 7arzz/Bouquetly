import React from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Deterministic flower positions from the reference.
 */
const POSITIONS = [
  { x: 0, y: -68, scale: 1.0, rotate: -2 },
  { x: -38, y: -52, scale: 0.93, rotate: -14 },
  { x: 38, y: -54, scale: 0.93, rotate: 12 },
  { x: -72, y: -28, scale: 0.87, rotate: -22 },
  { x: 4, y: -30, scale: 0.97, rotate: 4 },
  { x: 72, y: -28, scale: 0.87, rotate: 20 },
  { x: -50, y: -6, scale: 0.84, rotate: -10 },
  { x: 22, y: -10, scale: 0.88, rotate: 6 },
  { x: 82, y: -4, scale: 0.82, rotate: 26 },
  { x: -88, y: 10, scale: 0.8, rotate: -28 },
  { x: -22, y: 14, scale: 0.85, rotate: -5 },
  { x: 50, y: 16, scale: 0.82, rotate: 15 },
  { x: -62, y: 34, scale: 0.78, rotate: -18 },
  { x: 8, y: 38, scale: 0.8, rotate: 5 },
  { x: 65, y: 40, scale: 0.76, rotate: 24 },
];

const FlowerSVG = ({ flower }) => {
  if (!flower?.image) return null;

  return (
    <image
      href={flower.image}
      x="-42"
      y="-42"
      width="84"
      height="84"
      style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}
    />
  );
};

const BouquetPreview = ({ selectedFlowers, wrapper, letter }) => {
  const hasFl = selectedFlowers.length > 0;
  const pc = wrapper?.color || "#e8e0d5";
  const pl = wrapper?.light || "#f3ede6";
  const pd = wrapper?.dark || "#c9bfb0";
  const rc = wrapper?.ribbon || "#9d4edd";

  const cx0 = 160;
  const cy0 = 185;
  const ry = 352;

  return (
    <div className="relative w-full flex flex-col items-center justify-center select-none py-4">
      <AnimatePresence>
        {!hasFl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-[560px] flex items-center justify-center"
          >
            <div className="text-white/20 text-center italic border-2 border-dashed border-white/10 rounded-3xl p-10 flex flex-col items-center justify-center gap-3">
              <span className="text-4xl">💐</span>
              <span>
                Pick some flowers
                <br />
                to start your bouquet
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasFl && (
        <motion.svg
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bouquet-svg drop-shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          viewBox="0 0 320 560"
          width="320"
          height="560"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="wrapHighlight" cx="35%" cy="20%" r="70%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <radialGradient id="wrapHighlightR" cx="65%" cy="20%" r="70%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <linearGradient id="wrapShadowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(0,0,0,0.15)" />
              <stop offset="50%" stopColor="rgba(0,0,0,0)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
            </linearGradient>
            <linearGradient id="foldHighlight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.4)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(0,0,0,0.2)" />
              <stop offset="20%" stopColor="rgba(255,255,255,0.2)" />
              <stop offset="50%" stopColor="rgba(0,0,0,0)" />
              <stop offset="80%" stopColor="rgba(255,255,255,0.2)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
            </linearGradient>
            <filter id="softShadow">
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="5"
                floodColor="rgba(0,0,0,0.3)"
              />
            </filter>
            <filter id="strongShadow">
              <feDropShadow
                dx="0"
                dy="5"
                stdDeviation="8"
                floodColor="rgba(0,0,0,0.4)"
              />
            </filter>
            <filter id="flowerShadow">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="6"
                floodColor="rgba(0,0,0,0.5)"
              />
            </filter>
            <clipPath id="flowerClip">
              <ellipse cx="160" cy="165" rx="120" ry="110" />
            </clipPath>
            <linearGradient id="stemGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2d6a1f" />
              <stop offset="40%" stopColor="#4a8c33" />
              <stop offset="100%" stopColor="#2d6a1f" />
            </linearGradient>
            <linearGradient id="handleGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(0,0,0,0.3)" />
              <stop offset="30%" stopColor="rgba(255,255,255,0.15)" />
              <stop offset="70%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
            </linearGradient>
          </defs>

          {/* WRAPPER IMAGE OR SVG */}
          <g transform="translate(160, 280) scale(1.15) translate(-160, -280)">
            {wrapper?.image ? (
              <g filter="url(#softShadow)">
                <image
                  href={wrapper.image}
                  x="0"
                  y="0"
                  width="320"
                  height="560"
                  preserveAspectRatio="xMidYMid meet"
                />
              </g>
            ) : (
              <>
                {/* BACK WRAP */}
                <g filter="url(#softShadow)">
                  {/* Outer large back wrap */}
                  <path
                    d="M 160 375 C 10 200, -20 50, 40 10 C 90 -20, 140 20, 160 50 C 180 20, 230 -20, 280 10 C 340 50, 310 200, 160 375 Z"
                    fill={pl}
                    opacity="0.6"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="1"
                  />

                  {/* Inner back wrap layer */}
                  <path
                    d="M 160 370 C 40 220, 10 70, 60 20 C 100 -10, 140 30, 160 60 C 180 30, 220 -10, 260 20 C 310 70, 280 220, 160 370 Z"
                    fill={pc}
                    opacity="0.8"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1"
                  />
                </g>
              </>
            )}
          </g>

          {/* STEMS AND LEAVES REMOVED */}

          {/* FRONT WRAP */}
          {!wrapper?.image && (
            <g transform="translate(160, 280) scale(1.15) translate(-160, -280)">
              <g filter="url(#strongShadow)">
                {/* Left large fold */}
                <path
                  d="M 160 380 L 140 380 C 40 250, 20 120, 70 80 C 100 50, 140 80, 160 110 L 160 380 Z"
                  fill={pl}
                  opacity="0.95"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1"
                />
                <path
                  d="M 160 380 L 140 380 C 40 250, 20 120, 70 80 C 100 50, 140 80, 160 110 L 160 380 Z"
                  fill="url(#wrapShadowGrad)"
                  opacity="0.4"
                />

                {/* Right large fold overlapping */}
                <path
                  d="M 160 380 L 180 380 C 280 250, 300 120, 250 80 C 220 50, 180 80, 160 110 L 160 380 Z"
                  fill={pc}
                  opacity="0.95"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1"
                />
                <path
                  d="M 160 380 L 180 380 C 280 250, 300 120, 250 80 C 220 50, 180 80, 160 110 L 160 380 Z"
                  fill="url(#wrapShadowGrad)"
                  opacity="0.3"
                />

                {/* Center lower folded triangle (the tie point cover) */}
                <path
                  d="M 160 410 C 100 360, 110 250, 160 220 C 210 250, 220 360, 160 410 Z"
                  fill={pl}
                  opacity="1"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1"
                />
                <path
                  d="M 160 410 C 100 360, 110 250, 160 220 C 210 250, 220 360, 160 410 Z"
                  fill="url(#foldHighlight)"
                  opacity="0.5"
                />
              </g>
            </g>
          )}

          {/* HANDLE */}
          {!wrapper?.image && (
            <g transform="translate(160, 280) scale(1.15) translate(-160, -280)">
              <g filter="url(#softShadow)">
                <path
                  d="M 140 380 C 130 450, 135 550, 145 560 L 175 560 C 185 550, 190 450, 180 380 Z"
                  fill={pd}
                />
                <path
                  d="M 140 380 C 130 450, 135 550, 145 560 L 175 560 C 185 550, 190 450, 180 380 Z"
                  fill="url(#handleGrad)"
                />
                {/* Gather creases */}
                {[145, 152, 160, 168, 175].map((x, i) => (
                  <path
                    key={i}
                    d={`M ${x} 380 C ${x - 5} 450, ${x} 550, ${x} 560`}
                    fill="none"
                    stroke="rgba(0,0,0,0.15)"
                    strokeWidth="1"
                  />
                ))}
              </g>
            </g>
          )}

          {/* FLOWERS */}
          <g clipPath="url(#flowerClip)">
            {selectedFlowers.map((flower, i) => {
              const pos = POSITIONS[i] || {
                x: 0,
                y: 0,
                scale: 0.78,
                rotate: 0,
              };
              return (
                <motion.g
                  key={i}
                  initial={{
                    opacity: 0,
                    scale: 0,
                    x: cx0 + pos.x,
                    y: cy0 + pos.y,
                    rotate: pos.rotate,
                  }}
                  animate={{
                    opacity: 1,
                    scale: pos.scale,
                    x: cx0 + pos.x,
                    y: cy0 + pos.y,
                    rotate: pos.rotate,
                  }}
                  transition={{
                    delay: i * 0.05,
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                  }}
                  filter="url(#flowerShadow)"
                >
                  <FlowerSVG flower={flower} />
                </motion.g>
              );
            })}
          </g>

          {/* MESSAGE CARD */}
          {letter && (
            <motion.foreignObject
              initial={{ opacity: 0, y: 390, scale: 0.9 }}
              animate={{ opacity: 1, y: 380, scale: 1 }}
              x="80"
              y="380"
              width="160"
              height="80"
            >
              <div className="w-full h-full p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-xl flex items-center justify-center text-center overflow-hidden border border-white/20">
                <p className="text-[#4a4a4a] text-[10px] font-medium leading-relaxed line-clamp-3">
                  {letter}
                </p>
                {/* Decorative elements */}
                <div className="absolute top-1 right-1 text-[8px] opacity-20">
                  ✨
                </div>
                <div className="absolute bottom-1 left-1 text-[8px] opacity-20">
                  ✨
                </div>
              </div>
            </motion.foreignObject>
          )}

          {/* RIBBON */}
          <g filter="url(#flowerShadow)">
            {/* Tails */}
            <path
              d="M 160 380 Q 120 480, 80 550 Q 110 530, 140 550 Q 150 450, 160 380 Z"
              fill={rc}
              opacity="0.9"
            />
            <path
              d="M 160 380 Q 200 480, 240 550 Q 210 530, 180 550 Q 170 450, 160 380 Z"
              fill={rc}
              opacity="0.9"
            />
            {/* Tails highlight/shadow */}
            <path
              d="M 160 380 Q 120 480, 80 550 Q 110 530, 140 550 Q 150 450, 160 380 Z"
              fill="url(#ribbonGrad)"
              opacity="0.6"
            />
            <path
              d="M 160 380 Q 200 480, 240 550 Q 210 530, 180 550 Q 170 450, 160 380 Z"
              fill="url(#ribbonGrad)"
              opacity="0.6"
            />

            {/* Loops */}
            <path
              d="M 160 380 C 110 350, 60 370, 80 400 C 100 430, 150 400, 160 380 Z"
              fill={rc}
            />
            <path
              d="M 160 380 C 210 350, 260 370, 240 400 C 220 430, 170 400, 160 380 Z"
              fill={rc}
            />
            {/* Loop inner shadow */}
            <path
              d="M 160 380 C 110 350, 60 370, 80 400 C 100 430, 150 400, 160 380 Z"
              fill="rgba(0,0,0,0.15)"
            />
            <path
              d="M 160 380 C 210 350, 260 370, 240 400 C 220 430, 170 400, 160 380 Z"
              fill="rgba(0,0,0,0.15)"
            />
            {/* Center knot */}
            <ellipse cx="160" cy="380" rx="14" ry="10" fill={rc} />
            <ellipse
              cx="160"
              cy="380"
              rx="14"
              ry="10"
              fill="url(#ribbonGrad)"
            />
            {/* Pearl */}
            <circle
              cx="160"
              cy="380"
              r="4"
              fill="#ffffff"
              filter="url(#softShadow)"
            />
          </g>
        </motion.svg>
      )}
    </div>
  );
};

export default BouquetPreview;
