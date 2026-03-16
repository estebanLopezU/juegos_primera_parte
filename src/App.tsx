import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Trash2, 
  Lightbulb, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  Code2,
  Trophy,
  Coins,
  ArrowUp,
  Info,
  Lock,
  Unlock,
  Plus
} from 'lucide-react';
import { LEVELS } from './levels';
import { Command, CommandType, Direction, GameState } from './types';
import { cn } from './lib/utils';
import Logo from './components/Logo';
import IntroScreen from './components/IntroScreen';

const GRID_SIZE = 60;

const CyberpunkBackground = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#050505]">
    {/* Distant Cityscape */}
    <div className="absolute inset-0 opacity-20">
      <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#1a0b2e] to-transparent" />
      {[...Array(15)].map((_, i) => (
        <div 
          key={i}
          className="absolute bottom-0 bg-[#0a0a1a] border-t border-x border-purple-500/20"
          style={{
            left: `${i * 8}%`,
            width: `${5 + Math.random() * 10}%`,
            height: `${20 + Math.random() * 40}%`,
            transition: 'height 2s ease-in-out',
          }}
        >
          <div className="grid grid-cols-2 gap-1 p-1 opacity-30">
            {[...Array(10)].map((_, j) => (
              <div key={j} className="h-1 w-full bg-blue-400/50" />
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Neon Glows */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
    <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-600/10 rounded-full blur-[100px] animate-pulse delay-1000" />

    {/* Holograms */}
    <div className="absolute top-20 right-[10%] w-32 h-48 border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm flex items-center justify-center animate-float">
      <div className="text-cyan-400 text-[8px] font-mono leading-tight">
        SYSTEM_STATUS: OK<br/>
        LATENCY: 12ms<br/>
        GRID_SYNC: ACTIVE<br/>
        <div className="mt-2 h-1 w-full bg-cyan-400/20 overflow-hidden">
          <div className="h-full bg-cyan-400 animate-scan" style={{ width: '60%' }} />
        </div>
      </div>
    </div>

    {/* Wet Street Reflection Effect */}
    <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-80" />
    <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent blur-sm" />
  </div>
);

export default function App() {
  console.log("LabGIT: App component rendering...");
  const [showIntro, setShowIntro] = useState(true);
  const [showLevelSelect, setShowLevelSelect] = useState(false);
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [maxLevelReached, setMaxLevelReached] = useState(1);
  const [dismissedTutorials, setDismissedTutorials] = useState<Set<number>>(new Set());
  
  useEffect(() => {
    console.log("LabGIT: App component mounted");
    const savedMaxLevel = localStorage.getItem('labgit_max_level');
    if (savedMaxLevel) {
      setMaxLevelReached(parseInt(savedMaxLevel, 10));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('labgit_max_level', maxLevelReached.toString());
  }, [maxLevelReached]);
  
  // Safety check for levels
  if (!LEVELS || LEVELS.length === 0) {
    return <div className="p-8 text-center">Error: No se encontraron niveles.</div>;
  }

  const level = LEVELS[currentLevelIdx] || LEVELS[0];
  
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: level.id,
    playerPos: { ...level.startPos },
    playerDir: level.startDir,
    isExecuting: false,
    executionStep: -1,
    program: [],
    logs: [],
    failCount: 0,
    showHint: false,
    isSuccess: false,
    collectedCoins: 0,
    collectedCoinCoords: [],
    totalCoinsInLevel: level.grid.flat().filter(c => c === 4).length,
  });

  const [message, setMessage] = useState<{ text: string; type: 'info' | 'success' | 'error' | 'hint' } | null>({
    text: level.description,
    type: 'info'
  });

  // Reset game state when level changes
  useEffect(() => {
    if (!level) return;
    setGameState(prev => ({
      ...prev,
      currentLevel: level.id,
      playerPos: { ...level.startPos },
      playerDir: level.startDir,
      isExecuting: false,
      executionStep: -1,
      isSuccess: false,
      logs: [],
      showHint: false,
      collectedCoins: 0,
      collectedCoinCoords: [],
      totalCoinsInLevel: level.grid.flat().filter(c => c === 4).length,
    }));
    setMessage({ text: level.description, type: 'info' });
  }, [level]);

  const addCommand = (type: CommandType, parentId?: string) => {
    if (gameState.isExecuting) return;
    
    const newCommand: Command = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      value: type === 'REPEAT' ? 2 : undefined,
      children: type === 'REPEAT' || type === 'IF' ? [] : undefined
    };
    
    setGameState(prev => {
      if (!parentId) {
        return {
          ...prev,
          program: [...prev.program, newCommand]
        };
      }

      const addToParent = (commands: Command[]): Command[] => {
        return commands.map(cmd => {
          if (cmd.id === parentId && cmd.children) {
            return { ...cmd, children: [...cmd.children, newCommand] };
          }
          if (cmd.children) {
            return { ...cmd, children: addToParent(cmd.children) };
          }
          return cmd;
        });
      };

      return {
        ...prev,
        program: addToParent(prev.program)
      };
    });
  };

  const removeCommand = (id: string) => {
    if (gameState.isExecuting) return;
    
    const removeFromList = (commands: Command[]): Command[] => {
      return commands
        .filter(cmd => cmd.id !== id)
        .map(cmd => ({
          ...cmd,
          children: cmd.children ? removeFromList(cmd.children) : undefined
        }));
    };

    setGameState(prev => ({
      ...prev,
      program: removeFromList(prev.program)
    }));
  };

  const updateCommandValue = (id: string, value: any) => {
    const updateInList = (commands: Command[]): Command[] => {
      return commands.map(cmd => {
        if (cmd.id === id) {
          return { ...cmd, value };
        }
        if (cmd.children) {
          return { ...cmd, children: updateInList(cmd.children) };
        }
        return cmd;
      });
    };

    setGameState(prev => ({
      ...prev,
      program: updateInList(prev.program)
    }));
  };

  const clearProgram = () => {
    if (gameState.isExecuting) return;
    setGameState(prev => ({ ...prev, program: [], logs: [] }));
  };

  const CommandBlock = ({ command, isNested = false }: { command: Command, isNested?: boolean, key?: string }) => {
    const isActive = gameState.activeCommandId === command.id;
    
    return (
      <motion.div 
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ 
          opacity: 1, 
          x: 0,
          scale: isActive ? 1.02 : (isNested ? 0.95 : 1)
        }}
        className={cn(
          "group relative p-3 rounded-xl border flex flex-col transition-all backdrop-blur-sm",
          isActive ? "bg-emerald-500/20 border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)] z-10" : "bg-white/5 border-white/10",
          command.type === 'REPEAT' && "border-l-4 border-l-purple-500 bg-purple-500/5",
          command.type === 'IF' && "border-l-4 border-l-amber-500 bg-amber-500/5",
          isNested && "origin-left"
        )}
      >
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-lg",
              command.type === 'MOVE' && "bg-blue-500 shadow-blue-500/20",
              command.type === 'TURN_RIGHT' && "bg-orange-500 shadow-orange-500/20",
              command.type === 'TURN_LEFT' && "bg-indigo-500 shadow-indigo-500/20",
              command.type === 'JUMP' && "bg-pink-500 shadow-pink-500/20",
              command.type === 'REPEAT' && "bg-purple-500 shadow-purple-500/20",
              command.type === 'IF' && "bg-amber-500 shadow-amber-500/20"
            )}>
              {command.type === 'MOVE' && <ChevronRight size={18} />}
              {command.type === 'TURN_RIGHT' && <RotateCcw size={18} className="rotate-180" />}
              {command.type === 'TURN_LEFT' && <RotateCcw size={18} />}
              {command.type === 'JUMP' && <ArrowUp size={18} />}
              {command.type === 'REPEAT' && <RotateCcw size={18} />}
              {command.type === 'IF' && <HelpCircle size={18} />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-white">
                  {command.type === 'MOVE' && "avanzar()"}
                  {command.type === 'TURN_RIGHT' && "girarDerecha()"}
                  {command.type === 'TURN_LEFT' && "girarIzquierda()"}
                  {command.type === 'JUMP' && "saltar()"}
                  {command.type === 'REPEAT' && "repetir"}
                  {command.type === 'IF' && "si(caminoLibre)"}
                </p>
                {command.type === 'REPEAT' && (
                  <select 
                    value={command.value}
                    onChange={(e) => updateCommandValue(command.id, parseInt(e.target.value))}
                    className="bg-purple-500/20 border border-purple-500/30 rounded px-1 text-[10px] text-purple-200 outline-none focus:border-purple-400"
                  >
                    {[2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n} className="bg-stone-900">{n} veces</option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>
          <button 
            onClick={() => removeCommand(command.id)}
            className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-400 transition-all"
          >
            <Trash2 size={14} />
          </button>
        </div>

        {(command.type === 'REPEAT' || command.type === 'IF') && (
          <div className="mt-3 ml-4 pl-4 border-l-2 border-white/10 space-y-2">
            {command.children && command.children.length > 0 ? (
              command.children.map((child) => (
                <CommandBlock key={child.id} command={child} isNested />
              ))
            ) : (
              <div className="py-4 border-2 border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center gap-2 opacity-30">
                <p className="text-[10px] uppercase font-bold tracking-widest">Bloque Vacío</p>
              </div>
            )}
            
            <div className="pt-2 flex flex-col gap-2">
              <div className="flex items-center gap-2 opacity-40">
                <Plus size={10} className="text-white" />
                <span className="text-[8px] uppercase font-bold tracking-widest text-white">Añadir acción</span>
              </div>
              <div className="flex gap-2">
                {level.availableCommands.filter(t => t !== 'REPEAT' && t !== 'IF').map(type => (
                  <button
                    key={type}
                    onClick={() => addCommand(type, command.id)}
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white/40 hover:text-white group/btn"
                    title={`Añadir ${type.toLowerCase()} al bucle`}
                  >
                    {type === 'MOVE' && <ChevronRight size={14} />}
                    {type === 'TURN_RIGHT' && <RotateCcw size={14} className="rotate-180" />}
                    {type === 'TURN_LEFT' && <RotateCcw size={14} />}
                    {type === 'JUMP' && <ArrowUp size={14} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    );
  };
  const resetPlayer = () => {
    setGameState(prev => ({
      ...prev,
      playerPos: { ...level.startPos },
      playerDir: level.startDir,
      isExecuting: false,
      executionStep: -1,
      activeCommandId: undefined,
      isSuccess: false,
      collectedCoins: 0,
      collectedCoinCoords: [],
    }));
  };

  const runProgram = async () => {
    if (gameState.isExecuting || gameState.program.length === 0) return;
    
    resetPlayer();
    setGameState(prev => ({ ...prev, isExecuting: true, logs: ["Iniciando programa..."] }));
    
    const executeCommands = async (commands: Command[]) => {
      let currentPos = { ...level.startPos };
      let currentDir = level.startDir;
      const collectedInThisRun = new Set<string>();

      for (let i = 0; i < commands.length; i++) {
        const cmd = commands[i];
        setGameState(prev => ({ ...prev, executionStep: i }));
        
        const result = await executeSingleCommand(cmd, currentPos, currentDir, collectedInThisRun);
        if (!result.success) {
          setGameState(prev => ({ 
            ...prev, 
            isExecuting: false, 
            failCount: prev.failCount + 1,
            showHint: prev.failCount + 1 >= 3
          }));
          setMessage({ text: result.error || "¡Oh no! Algo salió mal.", type: 'error' });
          return false;
        }
        
        currentPos = result.newPos;
        currentDir = result.newDir;
        
        // Wait for animation
        await new Promise(resolve => setTimeout(resolve, 500));

        // Check if goal reached
        if (level.grid[currentPos.y][currentPos.x] === 2) {
          setGameState(prev => ({ ...prev, isExecuting: false, isSuccess: true }));
          setMaxLevelReached(prev => Math.max(prev, level.id + 1));
          setMessage({ text: "¡Excelente! Has llegado a la meta.", type: 'success' });
          return true;
        }
      }
      
      setGameState(prev => ({ 
        ...prev, 
        isExecuting: false,
        failCount: prev.failCount + 1,
        showHint: prev.failCount + 1 >= 3
      }));
      setMessage({ text: "El programa terminó pero no llegaste a la meta. ¡Inténtalo de nuevo!", type: 'error' });
      return false;
    };

    await executeCommands(gameState.program);
  };

  const executeSingleCommand = async (
    cmd: Command, 
    pos: { x: number; y: number }, 
    dir: Direction,
    collectedInThisRun: Set<string>
  ): Promise<{ success: boolean; newPos: { x: number; y: number }; newDir: Direction; error?: string }> => {
    setGameState(prev => ({ ...prev, activeCommandId: cmd.id }));
    let newPos = { ...pos };
    let newDir = dir;

    switch (cmd.type) {
      case 'MOVE':
        if (dir === 'UP') newPos.y -= 1;
        if (dir === 'DOWN') newPos.y += 1;
        if (dir === 'LEFT') newPos.x -= 1;
        if (dir === 'RIGHT') newPos.x += 1;

        // Check boundaries and walls
        if (newPos.y < 0 || newPos.y >= level.grid.length || newPos.x < 0 || newPos.x >= level.grid[0].length || level.grid[newPos.y][newPos.x] === 1 || level.grid[newPos.y][newPos.x] === 5) {
          const errorMsg = level.grid[newPos.y]?.[newPos.x] === 5 ? "¡Te caíste en un abismo! Necesitas saltar." : "¡Chocaste con una pared!";
          return { success: false, newPos: pos, newDir: dir, error: errorMsg };
        }
        
        // Collect coin
        if (level.grid[newPos.y][newPos.x] === 4) {
          const coordKey = `${newPos.x},${newPos.y}`;
          if (!collectedInThisRun.has(coordKey)) {
            collectedInThisRun.add(coordKey);
            setGameState(prev => ({ 
              ...prev, 
              collectedCoins: prev.collectedCoins + 1,
              collectedCoinCoords: [...prev.collectedCoinCoords, coordKey]
            }));
          }
        }

        setGameState(prev => ({ ...prev, playerPos: newPos }));
        return { success: true, newPos, newDir };

      case 'JUMP':
        // Jump moves 2 spaces forward
        if (dir === 'UP') newPos.y -= 2;
        if (dir === 'DOWN') newPos.y += 2;
        if (dir === 'LEFT') newPos.x -= 2;
        if (dir === 'RIGHT') newPos.x += 2;

        // Check boundaries and walls (can jump over gaps/walls but must land on empty/goal/coin)
        if (newPos.y < 0 || newPos.y >= level.grid.length || newPos.x < 0 || newPos.x >= level.grid[0].length || level.grid[newPos.y][newPos.x] === 1 || level.grid[newPos.y][newPos.x] === 5) {
          return { success: false, newPos: pos, newDir: dir, error: "¡Aterrizaje fallido!" };
        }

        // Collect coin if landed on one
        if (level.grid[newPos.y][newPos.x] === 4) {
          const coordKey = `${newPos.x},${newPos.y}`;
          if (!collectedInThisRun.has(coordKey)) {
            collectedInThisRun.add(coordKey);
            setGameState(prev => ({ 
              ...prev, 
              collectedCoins: prev.collectedCoins + 1,
              collectedCoinCoords: [...prev.collectedCoinCoords, coordKey]
            }));
          }
        }

        setGameState(prev => ({ ...prev, playerPos: newPos }));
        return { success: true, newPos, newDir };

      case 'TURN_RIGHT': {
        const dirs: Direction[] = ['UP', 'RIGHT', 'DOWN', 'LEFT'];
        const idx = dirs.indexOf(dir);
        newDir = dirs[(idx + 1) % 4];
        setGameState(prev => ({ ...prev, playerDir: newDir }));
        return { success: true, newPos, newDir };
      }

      case 'TURN_LEFT': {
        const dirs: Direction[] = ['UP', 'RIGHT', 'DOWN', 'LEFT'];
        const idx = dirs.indexOf(dir);
        newDir = dirs[(idx - 1 + 4) % 4];
        setGameState(prev => ({ ...prev, playerDir: newDir }));
        return { success: true, newPos, newDir };
      }

      case 'REPEAT':
        const repeatCount = cmd.value || 2;
        let rPos = pos;
        let rDir = dir;
        for (let r = 0; r < repeatCount; r++) {
          for (const child of (cmd.children || [])) {
            const res = await executeSingleCommand(child, rPos, rDir, collectedInThisRun);
            if (!res.success) return res;
            rPos = res.newPos;
            rDir = res.newDir;
            await new Promise(resolve => setTimeout(resolve, 300));
            // Check goal inside loop
            if (level.grid[rPos.y][rPos.x] === 2) return { success: true, newPos: rPos, newDir: rDir };
          }
        }
        return { success: true, newPos: rPos, newDir: rDir };

      case 'IF':
        // Simple logic: if path ahead is clear
        let checkPos = { ...pos };
        if (dir === 'UP') checkPos.y -= 1;
        if (dir === 'DOWN') checkPos.y += 1;
        if (dir === 'LEFT') checkPos.x -= 1;
        if (dir === 'RIGHT') checkPos.x += 1;

        const pathClear = !(checkPos.y < 0 || checkPos.y >= level.grid.length || checkPos.x < 0 || checkPos.x >= level.grid[0].length || level.grid[checkPos.y][checkPos.x] === 1 || level.grid[checkPos.y][checkPos.x] === 5);
        
        if (pathClear) {
          let iPos = pos;
          let iDir = dir;
          for (const child of (cmd.children || [])) {
            const res = await executeSingleCommand(child, iPos, iDir, collectedInThisRun);
            if (!res.success) return res;
            iPos = res.newPos;
            iDir = res.newDir;
            await new Promise(resolve => setTimeout(resolve, 300));
            if (level.grid[iPos.y][iPos.x] === 2) return { success: true, newPos: iPos, newDir: iDir };
          }
          return { success: true, newPos: iPos, newDir: iDir };
        }
        return { success: true, newPos, newDir };

      default:
        return { success: true, newPos, newDir };
    }
  };

  const nextLevel = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
    }
  };

  const prevLevel = () => {
    if (currentLevelIdx > 0) {
      setCurrentLevelIdx(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-stone-200 font-sans p-4 md:p-8 relative overflow-x-hidden">
      <AnimatePresence>
        {showIntro && (
          <IntroScreen onStart={() => setShowIntro(false)} />
        )}
      </AnimatePresence>
      
      <CyberpunkBackground />
      
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-8 border-b border-white/10 pb-4 relative z-10">
        <Logo />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
              <Coins size={16} className="text-yellow-400" />
              <span className="text-sm font-medium">{gameState.collectedCoins} / {gameState.totalCoinsInLevel}</span>
            </div>
            <div 
              className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md cursor-pointer hover:bg-white/10 transition-colors"
              onClick={() => setShowLevelSelect(true)}
            >
              <Trophy size={16} className="text-amber-400" />
              <span className="text-sm font-medium">Nivel {level.id} / {LEVELS.length}</span>
            </div>
          <div className="flex gap-1">
            <button 
              onClick={prevLevel} 
              disabled={currentLevelIdx === 0}
              className="p-2 rounded-full hover:bg-black/5 disabled:opacity-20 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextLevel} 
              disabled={currentLevelIdx === LEVELS.length - 1 || (currentLevelIdx + 2 > maxLevelReached)}
              className="p-2 rounded-full hover:bg-black/5 disabled:opacity-20 transition-colors relative"
            >
              <ChevronRight size={20} />
              {currentLevelIdx + 2 > maxLevelReached && currentLevelIdx < LEVELS.length - 1 && (
                <div className="absolute -top-1 -right-1 bg-rose-500 rounded-full p-0.5 border border-[#050505]">
                  <XCircle size={8} className="text-white" />
                </div>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* Game World Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
              <h2 className="font-serif italic text-lg text-cyan-100">{level.title}</h2>
              <span className="text-xs uppercase tracking-widest font-bold opacity-40 text-cyan-400">{level.concept}</span>
            </div>
            
            <div className="p-8 flex justify-center items-center bg-black/20 min-h-[400px] relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
              <div 
                className="relative grid gap-1"
                style={{ 
                  gridTemplateColumns: `repeat(${level.grid[0].length}, ${GRID_SIZE}px)`,
                  gridTemplateRows: `repeat(${level.grid.length}, ${GRID_SIZE}px)`
                }}
              >
                {level.grid.map((row, y) => 
                  row.map((cell, x) => (
                      <div 
                        key={`${x}-${y}`}
                        className={cn(
                          "w-[60px] h-[60px] rounded-lg flex items-center justify-center transition-all duration-300",
                          cell === 1 ? "bg-stone-800 border border-white/5 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]" : 
                          cell === 5 ? "bg-black border-2 border-rose-500/20 shadow-[inset_0_0_20px_rgba(244,63,94,0.1)]" :
                          "bg-black/40 border border-cyan-500/20"
                        )}
                      >
                        {cell === 2 && (
                          <motion.div 
                            animate={{ y: [0, -5, 0], filter: ["drop-shadow(0 0 2px #fbbf24)", "drop-shadow(0 0 8px #fbbf24)", "drop-shadow(0 0 2px #fbbf24)"] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-3xl"
                          >
                            🚩
                          </motion.div>
                        )}
                        <AnimatePresence>
                          {cell === 4 && !gameState.collectedCoinCoords.includes(`${x},${y}`) && (
                            <motion.div 
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0, opacity: 0 }}
                              className="text-yellow-400"
                            >
                              <Coins size={24} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                        {cell === 5 && (
                          <div className="text-rose-500/20 font-mono text-[10px] uppercase tracking-tighter">void</div>
                        )}
                      </div>
                  ))
                )}

                {/* Player Character */}
                <motion.div 
                  className="absolute flex items-center justify-center text-4xl"
                  animate={{ 
                    x: gameState.playerPos.x * (GRID_SIZE + 4), 
                    y: gameState.playerPos.y * (GRID_SIZE + 4),
                    rotate: gameState.playerDir === 'UP' ? -90 : 
                            gameState.playerDir === 'DOWN' ? 90 : 
                            gameState.playerDir === 'LEFT' ? 180 : 0
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  style={{ width: GRID_SIZE, height: GRID_SIZE }}
                >
                  🤖
                </motion.div>
              </div>
            </div>

            <div className="p-6 bg-white/5 border-t border-white/10">
              <AnimatePresence mode="wait">
                {message && (
                  <motion.div 
                    key={message.text}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={cn(
                      "p-4 rounded-xl flex gap-3 items-start border backdrop-blur-md",
                      message.type === 'info' && "bg-cyan-500/10 border-cyan-500/20 text-cyan-100",
                      message.type === 'success' && "bg-emerald-500/10 border-emerald-500/20 text-emerald-100",
                      message.type === 'error' && "bg-rose-500/10 border-rose-500/20 text-rose-100",
                      message.type === 'hint' && "bg-amber-500/10 border-amber-500/20 text-amber-100"
                    )}
                  >
                    {message.type === 'info' && <HelpCircle className="shrink-0 mt-1 text-cyan-400" size={18} />}
                    {message.type === 'success' && <CheckCircle2 className="shrink-0 mt-1 text-emerald-400" size={18} />}
                    {message.type === 'error' && <XCircle className="shrink-0 mt-1 text-rose-400" size={18} />}
                    {message.type === 'hint' && <Lightbulb className="shrink-0 mt-1 text-amber-400" size={18} />}
                    <p className="text-sm leading-relaxed">{message.text}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {gameState.showHint && (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-widest opacity-40 text-cyan-400">Pistas de Ayuda</p>
                  {level.hints.map((hint, i) => (
                    <div key={i} className="flex gap-2 items-center text-sm text-amber-200 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                      <Lightbulb size={14} className="text-amber-400" />
                      {hint}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Programming Interface Section */}
        <div className="lg:col-span-5 flex flex-col gap-6 relative z-10">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 flex flex-col h-full min-h-[500px]">
            <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
              <h2 className="font-serif italic text-lg text-cyan-100">Editor de Código</h2>
              <div className="flex gap-2">
                <button 
                  onClick={clearProgram}
                  className="p-2 rounded-lg hover:bg-rose-500/20 text-rose-400 transition-colors"
                  title="Limpiar programa"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-3 bg-black/20">
              {gameState.program.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-30 text-center space-y-4 text-cyan-100">
                  <Code2 size={48} />
                  <p className="text-sm">Tu programa está vacío.<br/>Añade comandos desde el panel inferior.</p>
                </div>
              ) : (
                gameState.program.map((cmd) => (
                  <CommandBlock key={cmd.id} command={cmd} />
                ))
              )}
            </div>

            <div className="p-6 bg-white/5 border-t border-white/10 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {level.availableCommands.map(cmdType => (
                  <button
                    key={cmdType}
                    onClick={() => addCommand(cmdType)}
                    disabled={gameState.isExecuting}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-xl border text-xs font-mono transition-all hover:shadow-lg active:scale-95 disabled:opacity-50",
                      cmdType === 'MOVE' && "bg-blue-500/10 border-blue-500/30 text-blue-300 hover:bg-blue-500/20",
                      cmdType === 'TURN_RIGHT' && "bg-orange-500/10 border-orange-500/30 text-orange-300 hover:bg-orange-500/20",
                      cmdType === 'TURN_LEFT' && "bg-indigo-500/10 border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20",
                      cmdType === 'JUMP' && "bg-pink-500/10 border-pink-500/30 text-pink-300 hover:bg-pink-500/20",
                      cmdType === 'REPEAT' && "bg-purple-500/10 border-purple-500/30 text-purple-300 hover:bg-purple-500/20",
                      cmdType === 'IF' && "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20"
                    )}
                  >
                    {cmdType === 'MOVE' && "avanzar()"}
                    {cmdType === 'TURN_RIGHT' && "girarDerecha()"}
                    {cmdType === 'TURN_LEFT' && "girarIzquierda()"}
                    {cmdType === 'JUMP' && "saltar()"}
                    {cmdType === 'REPEAT' && "repetir()"}
                    {cmdType === 'IF' && "si()"}
                  </button>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={runProgram}
                  disabled={gameState.isExecuting || gameState.program.length === 0}
                  className="flex-1 bg-cyan-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/20 hover:bg-cyan-500 transition-all disabled:opacity-50 disabled:shadow-none"
                >
                  <Play size={20} fill="currentColor" />
                  EJECUTAR
                </button>
                <button 
                  onClick={resetPlayer}
                  className="bg-white/10 text-stone-300 p-4 rounded-xl hover:bg-white/20 transition-all border border-white/10"
                  title="Reiniciar posición"
                >
                  <RotateCcw size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Tutorial Overlay */}
      <AnimatePresence>
        {level.tutorial && !gameState.isExecuting && gameState.program.length === 0 && !dismissedTutorials.has(level.id) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-32 left-1/2 -translate-x-1/2 max-w-lg w-full bg-cyan-950/80 backdrop-blur-xl border border-cyan-500/30 p-6 rounded-2xl z-40 shadow-[0_0_50px_rgba(6,182,212,0.3)]"
          >
            <div className="flex gap-4 items-start">
              <div className="bg-cyan-500 p-2 rounded-lg text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                <Info size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-cyan-100 font-bold mb-2 flex justify-between items-center">
                  <span>Tutorial: {level.title}</span>
                  <span className="text-[10px] uppercase tracking-widest opacity-50">Concepto: {level.concept}</span>
                </h3>
                <ul className="space-y-3 mb-6">
                  {level.tutorial.steps.map((step, i) => (
                    <li key={i} className="text-sm text-cyan-100/90 flex gap-3">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-bold shrink-0 mt-0.5 border border-cyan-500/30">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setDismissedTutorials(prev => new Set(prev).add(level.id))}
                  className="w-full py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-xl text-cyan-100 text-xs font-bold tracking-widest transition-all active:scale-95"
                >
                  ENTENDIDO
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {gameState.isSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 max-w-md w-full text-center shadow-[0_0_50px_rgba(6,182,212,0.2)]"
            >
              <div className="w-20 h-20 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                <Trophy size={40} />
              </div>
              <h2 className="text-3xl font-bold mb-2 text-white">¡Nivel Completado!</h2>
              <p className="text-stone-400 mb-8">Has dominado el concepto de <span className="font-bold text-cyan-400">{level.concept}</span>.</p>
              
              <div className="flex flex-col gap-3">
                {currentLevelIdx < LEVELS.length - 1 ? (
                  <button 
                    onClick={nextLevel}
                    className="bg-cyan-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-cyan-600/20 hover:bg-cyan-500 transition-all"
                  >
                    Siguiente Nivel
                  </button>
                ) : (
                  <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 text-amber-200 font-medium">
                    ¡Felicidades! Has completado todos los niveles disponibles.
                  </div>
                )}
                <button 
                  onClick={() => setShowLevelSelect(true)}
                  className="bg-white/5 text-stone-300 py-3 rounded-2xl font-medium hover:bg-white/10 transition-all border border-white/10"
                >
                  Seleccionar Nivel
                </button>
                <button 
                  onClick={() => setGameState(prev => ({ ...prev, isSuccess: false }))}
                  className="text-stone-500 font-medium hover:text-stone-300 transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Level Selection Modal */}
      <AnimatePresence>
        {showLevelSelect && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 z-[60]"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#0a0a0a] border border-cyan-500/30 rounded-3xl p-8 max-w-2xl w-full shadow-[0_0_100px_rgba(6,182,212,0.2)]"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white">Selección de Nivel</h2>
                  <p className="text-cyan-400/60 text-sm font-mono">PROGRESO: {Math.round(((maxLevelReached - 1) / LEVELS.length) * 100)}%</p>
                </div>
                <button 
                  onClick={() => setShowLevelSelect(false)}
                  className="p-2 hover:bg-white/5 rounded-full text-stone-400 transition-colors"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {LEVELS.map((l, idx) => {
                  const isLocked = l.id > maxLevelReached;
                  const isCompleted = l.id < maxLevelReached;
                  const isCurrent = currentLevelIdx === idx;

                  return (
                    <button
                      key={l.id}
                      disabled={isLocked}
                      onClick={() => {
                        setCurrentLevelIdx(idx);
                        setShowLevelSelect(false);
                        setGameState(prev => ({ ...prev, isSuccess: false }));
                      }}
                      className={cn(
                        "relative h-24 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 group overflow-hidden",
                        isLocked ? "bg-stone-900/50 border-white/5 opacity-40 cursor-not-allowed" : 
                        isCurrent ? "bg-cyan-500/20 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]" :
                        isCompleted ? "bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20" :
                        "bg-white/5 border-white/10 hover:bg-white/10"
                      )}
                    >
                      {isLocked && <Lock size={16} className="text-stone-600" />}
                      {!isLocked && isCompleted && <CheckCircle2 size={16} className="text-emerald-400" />}
                      {!isLocked && !isCompleted && !isCurrent && <Unlock size={16} className="text-cyan-400/40" />}
                      
                      <span className={cn(
                        "text-xl font-bold font-mono",
                        isLocked ? "text-stone-600" : "text-white"
                      )}>
                        {l.id.toString().padStart(2, '0')}
                      </span>
                      
                      <span className="text-[8px] uppercase tracking-widest font-bold opacity-40">
                        {isLocked ? "Bloqueado" : l.concept.split(' ')[0]}
                      </span>

                      {!isLocked && (
                        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                <button 
                   onClick={() => {
                     if(window.confirm("¿Estás seguro de que quieres reiniciar todo tu progreso?")) {
                       setMaxLevelReached(1);
                       setCurrentLevelIdx(0);
                       localStorage.removeItem('labgit_max_level');
                       setShowLevelSelect(false);
                     }
                   }}
                   className="text-[10px] text-rose-500/50 hover:text-rose-500 transition-colors uppercase tracking-widest font-bold"
                >
                  Reiniciar Progreso
                </button>
                <p className="text-[10px] text-stone-600 uppercase tracking-widest font-bold">
                  Completa niveles para desbloquear el siguiente
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
