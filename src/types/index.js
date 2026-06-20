export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert' | 'custom';

export type GameMode = 'classic' | 'daily' | 'challenge';

export type Theme = 'classic' | 'dark' | 'ocean' | 'forest' | 'candy';

export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Board = CellValue[][];

export type Notes = Set<number>[][];

export interface CellPosition {
  row: number;
  col: number;
}

export interface GameState {
  board: Board;
  initialBoard: Board;
  solution: Board;
  notes: Notes;
  selectedCell: CellPosition | null;
  selectedNumber: number | null;
  isNoteMode: boolean;
  mistakes: number;
  maxMistakes: number;
  hintsRemaining: number;
  time: number;
  isPaused: boolean;
  isCompleted: boolean;
  difficulty: Difficulty;
  gameMode: GameMode;
  history: HistoryEntry[];
  historyIndex: number;
  challengeLevel?: number;
}

export interface HistoryEntry {
  board: Board;
  notes: Notes;
  mistakes: number;
}

export interface GameRecord {
  id: string;
  date: string;
  difficulty: Difficulty;
  gameMode: GameMode;
  time: number;
  completed: boolean;
  mistakes: number;
  hintsUsed: number;
  challengeLevel?: number;
}

export interface Stats {
  totalGames: number;
  totalCompleted: number;
  averageTime: Record<Difficulty, number>;
  winRate: Record<Difficulty, number>;
  bestTime: Record<Difficulty, number>;
  currentStreak: number;
  longestStreak: number;
  gamesByDifficulty: Record<Difficulty, number>;
}

export interface Settings {
  theme: Theme;
  fontSize: 'small' | 'medium' | 'large';
  borderThickness: 'thin' | 'medium' | 'thick';
  bigNumbers: boolean;
  autoNotes: boolean;
  highlightSameNumber: boolean;
  highlightRowColBox: boolean;
  errorLimit: number;
  hintsPerGame: number;
  showTimer: boolean;
  soundEnabled: boolean;
}

export interface GeneratorOptions {
  difficulty: Difficulty;
  symmetric?: boolean;
  customClues?: number;
  seed?: number;
}

export interface SolverResult {
  solution: Board | null;
  steps: number;
  techniques: string[];
}

export interface HintResult {
  position: CellPosition;
  value: number;
  reason: string;
  technique: string;
}

export interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  border: string;
  borderThick: string;
  cellBackground: string;
  cellSelected: string;
  cellHighlight: string;
  cellSameNumber: string;
  cellInitial: string;
  textInitial: string;
  textUser: string;
  textError: string;
  textNote: string;
  button: string;
  buttonText: string;
}
