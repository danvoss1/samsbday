import { useState, useEffect } from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen = ({ onStart }: StartScreenProps) => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; side: 'left' | 'right'; size: number; delay: number }[]>([]);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const p = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      side: (i % 2 === 0 ? 'left' : 'right') as 'left' | 'right',
      size: 2 + Math.random() * 4,
      delay: Math.random() * 5,
    }));
    setParticles(p);
  }, []);

  const handleStart = () => {
    setTransitioning(true);
    setTimeout(onStart, 1200);
  };

  return (
    <div className={`fixed inset-0 bg-background overflow-hidden transition-all duration-1000 ${transitioning ? 'scale-110 opacity-0' : ''}`}>
      {/* Fantasy side (left) */}
      <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-fantasy-deep/40 to-transparent" />
        {/* Glowing trees */}
        {[1, 2, 3].map(i => (
          <div key={i} className="absolute bottom-0 animate-pulse-glow" style={{ left: `${i * 20 + 5}%`, animationDelay: `${i * 0.5}s` }}>
            <div className="w-2 bg-gradient-to-t from-fantasy-deep to-fantasy rounded-full" style={{ height: `${80 + i * 30}px` }} />
            <div className="absolute -top-8 -left-6 w-14 h-14 rounded-full bg-fantasy/20 blur-xl" />
          </div>
        ))}
        {/* Floating spores */}
        {particles.filter(p => p.side === 'left').map(p => (
          <div
            key={p.id}
            className="absolute rounded-full bg-fantasy-glow/60 animate-float"
            style={{
              left: `${p.x * 0.5}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${3 + p.delay}s`,
            }}
          />
        ))}
        {/* Dragon silhouette */}
        <div className="absolute top-[15%] opacity-20" style={{ animation: 'dragon-fly 12s ease-in-out infinite' }}>
          <svg width="60" height="30" viewBox="0 0 60 30" fill="hsl(var(--fantasy))">
            <path d="M0 15 Q10 5 20 10 Q25 0 35 8 Q40 5 50 12 Q55 10 60 15 Q55 20 45 18 Q35 25 25 20 Q15 28 5 22 Z" />
          </svg>
        </div>
      </div>

      {/* Cyber side (right) */}
      <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-cyber-deep/40 to-transparent" />
        {/* Neon city skyline */}
        <div className="absolute bottom-0 w-full flex items-end justify-center gap-1 px-4">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="bg-cyber-deep/60 border-t border-cyber/30"
              style={{
                width: `${6 + Math.random() * 4}%`,
                height: `${30 + Math.sin(i) * 40 + Math.random() * 50}px`,
              }}
            >
              {i % 3 === 0 && (
                <div className="w-full h-0.5 bg-cyber-neon/40 mt-2 animate-pulse-glow" />
              )}
            </div>
          ))}
        </div>
        {/* Digital particles */}
        {particles.filter(p => p.side === 'right').map(p => (
          <div
            key={p.id}
            className="absolute bg-cyber-neon/50 animate-float"
            style={{
              right: `${(100 - p.x) * 0.5}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${2 + p.delay}s`,
            }}
          />
        ))}
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            linear-gradient(hsl(var(--cyber)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--cyber)) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Center fracture */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 fracture-line animate-fracture" />
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-fantasy/5 via-fracture/10 to-cyber/5 blur-xl" />

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h1 className="text-5xl md:text-7xl font-fantasy split-gradient-text mb-4 tracking-wider">
          Happy Birthday Sam :*
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl mb-10 text-center max-w-md">
          Enter the Split Reality Maze to unlock your gift.
        </p>
        <button
          onClick={handleStart}
          className="group relative px-10 py-4 font-display text-sm tracking-widest uppercase overflow-hidden rounded-lg"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-fantasy to-cyber opacity-80 group-hover:opacity-100 transition-opacity" />
          <span className="absolute inset-[1px] bg-background rounded-lg" />
          <span className="relative split-gradient-text font-semibold">Start the Maze</span>
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
