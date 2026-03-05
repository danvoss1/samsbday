import { useState, useEffect } from 'react';
import { TARGET_CODE } from './config';

interface SuccessScreenProps {
  onPlayAgain: () => void;
}

const SuccessScreen = ({ onPlayAgain }: SuccessScreenProps) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showMerge, setShowMerge] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowMerge(true), 400);
    const t2 = setTimeout(() => setRevealed(true), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(TARGET_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center overflow-hidden">
      {/* Merged world background */}
      <div className="absolute inset-0 bg-gradient-to-r from-fantasy-deep/30 via-background to-cyber-deep/30" />

      {/* Ambient particles */}
      {Array.from({ length: 40 }, (_, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            backgroundColor: i % 3 === 0
              ? 'hsl(var(--fantasy-glow) / 0.5)'
              : i % 3 === 1
              ? 'hsl(var(--cyber-neon) / 0.5)'
              : 'hsl(var(--fracture) / 0.4)',
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Dragon meets Cyber world illustration */}
      <div className={`relative mb-8 transition-all duration-1000 ${showMerge ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
        <div className="relative w-72 h-48 md:w-96 md:h-64">
          {/* Fantasy side - Dragon */}
          <div className="absolute left-0 top-0 w-1/2 h-full overflow-hidden rounded-l-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-fantasy-deep/60 to-fantasy/10 backdrop-blur-sm" />
            {/* Glowing trees */}
            <div className="absolute bottom-0 left-2 w-6 h-20 bg-gradient-to-t from-fantasy/30 to-fantasy-glow/10 rounded-t-full" />
            <div className="absolute bottom-0 left-10 w-5 h-16 bg-gradient-to-t from-fantasy/25 to-fantasy-glow/5 rounded-t-full" />
            <div className="absolute bottom-0 left-[70%] w-4 h-14 bg-gradient-to-t from-fantasy/20 to-transparent rounded-t-full" />
            {/* Dragon silhouette */}
            <svg viewBox="0 0 120 80" className="absolute top-4 left-2 w-32 h-24 md:w-40 md:h-28 animate-dragon-fly" style={{ animationDuration: '8s', animationIterationCount: 'infinite' }}>
              <g fill="hsl(var(--fantasy-glow))" opacity="0.7">
                {/* Body */}
                <ellipse cx="60" cy="45" rx="25" ry="12" />
                {/* Head */}
                <ellipse cx="90" cy="40" rx="10" ry="7" />
                {/* Snout */}
                <polygon points="98,38 108,40 98,42" />
                {/* Wings */}
                <path d="M45,35 Q30,10 20,15 Q35,25 40,33 Z" />
                <path d="M55,35 Q40,5 25,12 Q42,22 48,33 Z" />
                {/* Tail */}
                <path d="M35,45 Q15,50 10,60 Q20,55 35,48 Z" />
                {/* Eye */}
                <circle cx="93" cy="39" r="1.5" fill="hsl(var(--background))" />
              </g>
              {/* Fire breath */}
              <g opacity="0.4">
                <ellipse cx="112" cy="40" rx="6" ry="3" fill="hsl(var(--fantasy-glow))" />
                <ellipse cx="116" cy="40" rx="4" ry="2" fill="hsl(var(--fantasy))" />
              </g>
            </svg>
            {/* Floating spores */}
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-fantasy-glow/40 animate-float"
                style={{
                  left: `${15 + i * 15}%`,
                  top: `${20 + (i % 3) * 25}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
            {/* Ground glow */}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-fantasy/20 to-transparent" />
          </div>

          {/* Center fracture - merging */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-4 h-full z-10">
            <div className="w-full h-full fracture-line animate-fracture" />
            {/* Energy sparks */}
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-fracture animate-pulse-glow"
                style={{
                  top: `${10 + i * 18}%`,
                  left: `${30 + (i % 2) * 40}%`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>

          {/* Cyber side - Futuristic city */}
          <div className="absolute right-0 top-0 w-1/2 h-full overflow-hidden rounded-r-xl">
            <div className="absolute inset-0 bg-gradient-to-bl from-cyber-deep/60 to-cyber/10 backdrop-blur-sm" />
            {/* Neon buildings */}
            <div className="absolute bottom-0 right-2 w-8 h-28 bg-gradient-to-t from-cyber/30 to-cyber-deep/40 border-l border-r border-cyber-neon/20" />
            <div className="absolute bottom-0 right-12 w-6 h-20 bg-gradient-to-t from-cyber/25 to-cyber-deep/30 border-l border-cyber-neon/15" />
            <div className="absolute bottom-0 right-20 w-10 h-24 bg-gradient-to-t from-cyber/20 to-cyber-deep/35 border-l border-r border-cyber-neon/10" />
            <div className="absolute bottom-0 right-[70%] w-5 h-16 bg-gradient-to-t from-cyber/15 to-transparent border-r border-cyber-neon/10" />
            {/* Neon strips on buildings */}
            <div className="absolute bottom-8 right-3 w-6 h-px bg-cyber-neon/50" />
            <div className="absolute bottom-14 right-3 w-6 h-px bg-cyber-neon/30" />
            <div className="absolute bottom-6 right-21 w-8 h-px bg-cyber-neon/40" />
            {/* Drone */}
            <svg viewBox="0 0 30 20" className="absolute top-6 right-4 w-10 h-7 animate-drone-fly" style={{ animationDuration: '6s', animationIterationCount: 'infinite' }}>
              <rect x="10" y="10" width="10" height="5" rx="2" fill="hsl(var(--cyber-neon))" opacity="0.6" />
              <line x1="8" y1="10" x2="3" y2="6" stroke="hsl(var(--cyber-neon))" strokeWidth="0.8" opacity="0.5" />
              <line x1="22" y1="10" x2="27" y2="6" stroke="hsl(var(--cyber-neon))" strokeWidth="0.8" opacity="0.5" />
              <circle cx="3" cy="5" r="2" fill="hsl(var(--cyber-neon))" opacity="0.3" />
              <circle cx="27" cy="5" r="2" fill="hsl(var(--cyber-neon))" opacity="0.3" />
              <circle cx="15" cy="16" r="1" fill="hsl(var(--cyber-glow))" opacity="0.8" />
            </svg>
            {/* Holographic particles */}
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-cyber-neon/30 animate-float"
                style={{
                  right: `${10 + i * 14}%`,
                  top: `${15 + (i % 3) * 20}%`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            ))}
            {/* Grid lines */}
            <div className="absolute bottom-0 left-0 right-0 h-12 opacity-20"
              style={{
                backgroundImage: 'linear-gradient(hsl(var(--cyber-neon) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cyber-neon) / 0.3) 1px, transparent 1px)',
                backgroundSize: '8px 8px',
              }}
            />
          </div>

          {/* Glass overlay border */}
          <div className="absolute inset-0 rounded-xl border border-border/30 pointer-events-none" />
        </div>
      </div>

      {/* Text content */}
      <div className={`relative z-10 text-center transition-all duration-700 delay-500 ${showMerge ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h1 className="text-4xl md:text-6xl font-fantasy split-gradient-text mb-2">
          Congratulations Sam
        </h1>
        <p className="text-muted-foreground text-lg mb-12">
          You solved the Split Reality Maze.
        </p>

        {/* Code reveal */}
        <div className="mb-4">
          <p className="text-sm font-display uppercase tracking-widest text-muted-foreground mb-4"></p>
          <div className="flex gap-1.5 justify-center flex-wrap px-4">
            {TARGET_CODE.split('').map((char, i) => (
              <div
                key={i}
                className={`w-10 h-12 md:w-12 md:h-14 glass-panel flex items-center justify-center text-xl md:text-2xl font-display font-bold
                  ${i < TARGET_CODE.length / 2 ? 'text-glow-fantasy text-fantasy-glow border-fantasy/30' : 'text-glow-cyber text-cyber-neon border-cyber/30'}
                  ${revealed ? 'animate-code-reveal' : 'opacity-0'}
                `}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {char}
              </div>
            ))}
          </div>
        </div>

        <p className="text-xl font-fantasy mt-8 mb-8">
          <span className="text-muted-foreground">Be ready to</span>
          <span className="split-gradient-text font-bold"> Switch 2 a new experience!</span>
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleCopy}
            className="px-6 py-3 glass-panel glow-fantasy font-display text-xs tracking-widest uppercase text-fantasy-glow hover:bg-fantasy/10 transition-colors"
          >
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
          <button
            onClick={onPlayAgain}
            className="px-6 py-3 glass-panel glow-cyber font-display text-xs tracking-widest uppercase text-cyber-neon hover:bg-cyber/10 transition-colors"
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;
