export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type CommandType = 'MOVE' | 'TURN_LEFT' | 'TURN_RIGHT' | 'JUMP' | 'REPEAT' | 'IF' | 'FUNCTION_CALL' | 'DEFINE_FUNCTION';

export interface Command {
  id: string;
  type: CommandType;
  value?: any;
  children?: Command[];
}

export interface Level {
  id: number;
  title: string;
  description: string;
  grid: number[][]; // 0: empty, 1: wall, 2: goal, 3: start, 4: coin, 5: gap (needs jump)
  startPos: { x: number; y: number };
  startDir: Direction;
  availableCommands: CommandType[];
  hints: string[];
  concept: string;
  tutorial?: {
    steps: string[];
  };
}

export interface GameState {
  currentLevel: number;
  playerPos: { x: number; y: number };
  playerDir: Direction;
  isExecuting: boolean;
  executionStep: number;
  activeCommandId?: string;
  program: Command[];
  logs: string[];
  failCount: number;
  showHint: boolean;
  isSuccess: boolean;
  collectedCoins: number;
  collectedCoinCoords: string[];
  totalCoinsInLevel: number;
}
