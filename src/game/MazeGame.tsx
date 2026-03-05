import { useState, useEffect, useCallback, useRef } from 'react';
import {
  MAZE_GRID, MAZE_WIDTH, MAZE_HEIGHT,
  START_POSITION, EXIT_POSITION,
  TARGET_CODE, CORRECT_PATH, FOG_RADIUS,
  getTileInfo, isWalkable, getSide,
} from './config';

interface MazeGameProps {
  onSuccess: () => void;
}

const MazeGame = ({ onSuccess }: MazeGameProps) => {
  const [playerPos, setPlayerPos] = useState(START_POSITION);
  const [collectedChars, setCollectedChars] = useState<string[]>([]);
  const [visitedTiles, setVisitedTiles] = useState<Set<string>>(new Set([`${START_POSITION.row},${START_POSITION.col}`]));
  const [fogEnabled, setFogEnabled] = useState(true);
  const [codeInput, setCodeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [ripple, setRipple] = useState<{ row: number; col: number } | null>(null);
  const [moveHistory, setMoveHistory] = useState<{ row: number; col: number }[]>([START_POSITION]);
  const mazeRef = useRef<HTMLDivElement>(null);

  const movePlayer = useCallback((dRow: number, dCol: number) => {
    setPlayerPos(prev => {
      const newRow = prev.row + dRow;
      const newCol = prev.col + dCol;
      if (!isWalkable(newRow, newCol)) return prev;

      const key = `${newRow},${newCol}`;
      const tile = getTileInfo(newRow, newCol);

      setVisitedTiles(v => new Set(v).add(key));
      setMoveHistory(h => [...h, { row: newRow, col: newCol }]);

      // Collect character if on correct path and not already collected
      if (tile.isCorrectPath && tile.char) {
        const pathIndex = CORRECT_PATH.findIndex(p => p.row === newRow && p.col === newCol);
        if (pathIndex >= 0) {
          setCollectedChars(prev => {
            if (prev.length === pathIndex) {
              return [...prev, tile.char!];
            }
            return prev;
          });
        }
      }

      // Auto-trigger success when reaching exit
      if (newRow === EXIT_POSITION.row && newCol === EXIT_POSITION.col) {
        setTimeout(() => onSuccess(), 400);
      }

      setRipple({ row: newRow, col: newCol });
      setTimeout(() => setRipple(null), 600);

      return { row: newRow, col: newCol };
    });
  }, [onSuccess]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W': e.preventDefault(); movePlayer(-1, 0); break;
        case 'ArrowDown': case 's': case 'S': e.preventDefault(); movePlayer(1, 0); break;
        case 'ArrowLeft': case 'a': case 'A': e.preventDefault(); movePlayer(0, -1); break;
        case 'ArrowRight': case 'd': case 'D': e.preventDefault(); movePlayer(0, 1); break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [movePlayer]);

  const handleSubmit = () => {
    const cleaned = codeInput.toUpperCase().replace(/\s/g, '');
    if (cleaned === TARGET_CODE) {
      onSuccess();
    } else {
      setErrorMsg('That code does not match the reality path.');
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  const handleReset = () => {
    setPlayerPos(START_POSITION);
    setCollectedChars([]);
    setVisitedTiles(new Set([`${START_POSITION.row},${START_POSITION.col}`]));
    setMoveHistory([START_POSITION]);
    setCodeInput('');
    setErrorMsg('');
  };

  const handleUndo = () => {
    if (moveHistory.length <= 1) return;
    const newHistory = [...moveHistory];
    newHistory.pop();
    const lastPos = newHistory[newHistory.length - 1];
    setPlayerPos(lastPos);
    setMoveHistory(newHistory);
    // Recalculate collected chars
    const newCollected: string[] = [];
    for (const pos of newHistory) {
      const cp = CORRECT_PATH.find(p => p.row === pos.row && p.col === pos.col);
      if (cp && newCollected.length === CORRECT_PATH.indexOf(cp)) {
        newCollected.push(cp.char);
      }
    }
    setCollectedChars(newCollected);
  };

  const handleTileClick = (row: number, col: number) => {
    const dRow = row - playerPos.row;
    const dCol = col - playerPos.col;
    if (Math.abs(dRow) + Math.abs(dCol) === 1) {
      movePlayer(dRow, dCol);
    }
  };

  const isVisible = (row: number, col: number) => {
    if (!fogEnabled) return true;
    const dist = Math.abs(row - playerPos.row) + Math.abs(col - playerPos.col);
    return dist <= FOG_RADIUS;
  };

  const TILE_SIZE = 36;
  const playerSide = getSide(playerPos.col);

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-display split-gradient-text tracking-wider">The Split Reality Maze</h1>
        <p className="text-muted-foreground text-xs mt-1 max-w-xl">
          Navigate the fractured corridor where nature meets neon. Each step collects a character. Reach the exit, then enter the code you discovered.
        </p>
      </div>

      <div className="flex flex-1 gap-4 flex-col lg:flex-row">
        {/* Maze area */}
        <div className="flex-1 flex items-center justify-center">
          <div
            ref={mazeRef}
            className="glass-panel p-3 overflow-auto relative"
            style={{ maxHeight: '75vh', maxWidth: '100%' }}
          >
            <div
              className="relative"
              style={{
                width: MAZE_WIDTH * TILE_SIZE,
                height: MAZE_HEIGHT * TILE_SIZE,
              }}
            >
              {/* Maze split background */}
              <div className="absolute inset-0 flex">
                <div className="flex-1 bg-gradient-to-r from-fantasy-deep/10 to-transparent rounded-l-md" />
                <div className="w-px fracture-line animate-fracture opacity-40" />
                <div className="flex-1 bg-gradient-to-l from-cyber-deep/10 to-transparent rounded-r-md" />
              </div>

              {/* Tiles */}
              {MAZE_GRID.map((rowArr, row) =>
                rowArr.map((_, col) => {
                  const tile = getTileInfo(row, col);
                  const visible = isVisible(row, col);
                  const side = getSide(col);
                  const isPlayer = playerPos.row === row && playerPos.col === col;
                  const isStart = row === START_POSITION.row && col === START_POSITION.col;
                  const isExit = row === EXIT_POSITION.row && col === EXIT_POSITION.col;
                  const hasRipple = ripple?.row === row && ripple?.col === col;
                  const visited = visitedTiles.has(`${row},${col}`);

                  let bgClass = '';
                  let borderClass = '';
                  if (tile.type === 'wall') {
                    bgClass = side === 'fantasy'
                      ? 'bg-fantasy-wall'
                      : side === 'cyber'
                      ? 'bg-cyber-wall'
                      : 'bg-muted';
                    if (side === 'fantasy' && (row + col) % 5 === 0) {
                      borderClass = 'border border-fantasy/20';
                    }
                    if (side === 'cyber' && (row + col) % 4 === 0) {
                      borderClass = 'border border-cyber/15';
                    }
                  } else {
                    bgClass = side === 'fantasy'
                      ? 'bg-fantasy-floor'
                      : side === 'cyber'
                      ? 'bg-cyber-floor'
                      : 'bg-muted/30';
                    if (visited) {
                      bgClass += side === 'fantasy' ? ' bg-fantasy/5' : ' bg-cyber/5';
                    }
                  }

                  return (
                    <div
                      key={`${row}-${col}`}
                      className={`absolute transition-opacity duration-300 ${bgClass} ${borderClass} ${
                        !visible ? 'opacity-0' : 'opacity-100'
                      } ${tile.type !== 'wall' ? 'cursor-pointer hover:brightness-125' : ''}`}
                      style={{
                        left: col * TILE_SIZE,
                        top: row * TILE_SIZE,
                        width: TILE_SIZE,
                        height: TILE_SIZE,
                      }}
                      onClick={() => tile.type !== 'wall' && handleTileClick(row, col)}
                    >
                      {/* Wall decorations */}
                      {tile.type === 'wall' && side === 'fantasy' && (row * col) % 7 === 0 && visible && (
                        <div className="absolute inset-0 flex items-center justify-center text-fantasy/20 text-[8px]">✦</div>
                      )}
                      {tile.type === 'wall' && side === 'cyber' && (row * col) % 6 === 0 && visible && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-full h-px bg-cyber-neon/20" />
                        </div>
                      )}

                      {/* Character on tile */}
                      {tile.char && tile.type !== 'wall' && visible && !isPlayer && (
                        <div className={`absolute inset-0 flex items-center justify-center text-xs font-display font-bold ${
                          tile.isCorrectPath
                            ? side === 'fantasy' ? 'text-fantasy-glow/70' : 'text-cyber-neon/70'
                            : 'text-muted-foreground/30'
                        }`}>
                          {tile.char}
                        </div>
                      )}

                      {/* Start marker */}
                      {isStart && !isPlayer && visible && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-4 h-4 rounded-full bg-fantasy/40 animate-pulse-glow" />
                        </div>
                      )}

                      {/* Exit marker */}
                      {isExit && visible && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-5 h-5 rounded border-2 border-cyber-neon/60 animate-pulse-glow" />
                          <span className="absolute text-[7px] font-display text-cyber-neon/80">EXIT</span>
                        </div>
                      )}

                      {/* Player */}
                      {isPlayer && (
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                          <div className={`w-5 h-5 rounded-full ${
                            playerSide === 'fantasy'
                              ? 'bg-fantasy-glow shadow-[0_0_12px_hsl(var(--fantasy-glow))]'
                              : playerSide === 'cyber'
                              ? 'bg-cyber-neon shadow-[0_0_12px_hsl(var(--cyber-neon))]'
                              : 'bg-fracture shadow-[0_0_12px_hsl(var(--fracture))]'
                          } transition-all duration-150`} />
                        </div>
                      )}

                      {/* Ripple effect */}
                      {hasRipple && (
                        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                          <div className={`w-3 h-3 rounded-full animate-ripple ${
                            side === 'fantasy' ? 'bg-fantasy/30' : 'bg-cyber/30'
                          }`} />
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {/* Fog overlay */}
              {fogEnabled && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle ${FOG_RADIUS * TILE_SIZE + 20}px at ${
                      playerPos.col * TILE_SIZE + TILE_SIZE / 2
                    }px ${
                      playerPos.row * TILE_SIZE + TILE_SIZE / 2
                    }px, transparent 0%, hsl(var(--background) / 0.85) 100%)`,
                  }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Right panels */}
        <div className="w-full lg:w-72 flex flex-col gap-4 flex-shrink-0">
          {/* Collected Code */}
          <div className="glass-panel p-4">
            <h3 className="font-display text-xs tracking-widest uppercase text-muted-foreground mb-3">Collected Code</h3>
            <div className="flex gap-1 flex-wrap">
              {TARGET_CODE.split('').map((_, i) => (
                <div
                  key={i}
                  className={`w-8 h-9 rounded border flex items-center justify-center text-sm font-display font-bold transition-all duration-300 ${
                    collectedChars[i]
                      ? i < TARGET_CODE.length / 2
                        ? 'border-fantasy/40 text-fantasy-glow bg-fantasy/10 glow-fantasy'
                        : 'border-cyber/40 text-cyber-neon bg-cyber/10 glow-cyber'
                      : 'border-border/30 text-muted-foreground/20'
                  }`}
                >
                  {collectedChars[i] || '·'}
                </div>
              ))}
            </div>
          </div>

          {/* Objective */}
          <div className="glass-panel p-4">
            <h3 className="font-display text-xs tracking-widest uppercase text-muted-foreground mb-2">Objective</h3>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Start at <span className="text-fantasy-glow">START</span> and find <span className="text-cyber-neon">EXIT</span></li>
              <li>• Only one path is real</li>
              <li>• Collect characters along the way</li>
              <li>• Use WASD or arrow keys to move</li>
            </ul>
          </div>

          {/* Code Gate */}
          <div className="glass-panel p-4">
            <h3 className="font-display text-xs tracking-widest uppercase text-muted-foreground mb-2">Code Gate</h3>
            <p className="text-xs text-muted-foreground mb-3">
              When you reach the exit, type the full code below and submit.
            </p>
            <input
              type="text"
              value={codeInput}
              onChange={e => setCodeInput(e.target.value)}
              placeholder="Enter code..."
              className="w-full bg-muted/50 border border-border/30 rounded px-3 py-2 text-sm font-display tracking-widest text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 mb-3"
            />
            {errorMsg && (
              <p className="text-destructive text-xs mb-2 animate-fade-in">{errorMsg}</p>
            )}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleSubmit}
                className="px-3 py-2 text-xs font-display tracking-wider uppercase rounded bg-gradient-to-r from-fantasy to-cyber text-primary-foreground hover:brightness-110 transition-all"
              >
                Submit
              </button>
              <button
                onClick={handleReset}
                className="px-3 py-2 text-xs font-display tracking-wider uppercase rounded border border-border/40 text-muted-foreground hover:text-foreground hover:border-border transition-all"
              >
                Reset Run
              </button>
              <button
                onClick={handleUndo}
                className="px-3 py-2 text-xs font-display tracking-wider uppercase rounded border border-border/40 text-muted-foreground hover:text-foreground hover:border-border transition-all"
              >
                Undo Step
              </button>
              <button
                onClick={() => setFogEnabled(f => !f)}
                className={`px-3 py-2 text-xs font-display tracking-wider uppercase rounded border transition-all ${
                  fogEnabled ? 'border-fantasy/40 text-fantasy-glow' : 'border-border/40 text-muted-foreground'
                }`}
              >
                {fogEnabled ? 'Fog: On' : 'Fog: Off'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MazeGame;
