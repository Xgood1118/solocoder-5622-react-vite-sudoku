import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  cloneBoard,
  cloneNotes,
  createEmptyNotes,
  boardToString,
  stringToBoard
} from '../utils/index.js';
import { generateSudoku } from '../lib/generator.js';
import { getHint, isBoardComplete, computeAllNotes, solveSudoku } from '../lib/solver.js';
import { useSettingsStore } from './settingsStore.js';

const initialState = {
  board: null,
  initialBoard: null,
  solution: null,
  notes: null,
  selectedCell: null,
  selectedNumber: null,
  isNoteMode: false,
  mistakes: 0,
  maxMistakes: 3,
  hintsRemaining: 3,
  time: 0,
  isPaused: false,
  isCompleted: false,
  difficulty: 'medium',
  gameMode: 'classic',
  history: [],
  historyIndex: -1,
  challengeLevel: null
};

function serializeNotes(notes) {
  if (!notes) return null;
  return notes.map(row =>
    row.map(cell => Array.from(cell))
  );
}

function deserializeNotes(data) {
  if (!data) return null;
  return data.map(row =>
    row.map(cell => new Set(cell))
  );
}

function serializeHistory(history) {
  if (!history) return [];
  return history.map(entry => ({
    board: entry.board,
    notes: serializeNotes(entry.notes),
    mistakes: entry.mistakes
  }));
}

function deserializeHistory(data) {
  if (!data) return [];
  return data.map(entry => ({
    board: entry.board,
    notes: deserializeNotes(entry.notes),
    mistakes: entry.mistakes
  }));
}

export const useGameStore = create(
  persist(
    (set, get) => ({
      ...initialState,
      
      newGame: (options = {}) => {
        const { difficulty = 'medium', gameMode = 'classic', symmetric = true, seed } = options;
        const { errorLimit, hintsPerGame, autoNotes } = useSettingsStore.getState();
        
        const result = generateSudoku({
          difficulty,
          symmetric,
          seed
        });
        
        const initialNotes = autoNotes ? computeAllNotes(result.puzzle) : createEmptyNotes();
        
        const initialEntry = {
          board: cloneBoard(result.puzzle),
          notes: cloneNotes(initialNotes),
          mistakes: 0
        };
        
        set({
          board: cloneBoard(result.puzzle),
          initialBoard: cloneBoard(result.puzzle),
          solution: result.solution,
          notes: initialNotes,
          selectedCell: null,
          selectedNumber: null,
          isNoteMode: false,
          mistakes: 0,
          maxMistakes: errorLimit,
          hintsRemaining: hintsPerGame,
          time: 0,
          isPaused: false,
          isCompleted: false,
          difficulty,
          gameMode,
          history: [initialEntry],
          historyIndex: 0,
          challengeLevel: options.challengeLevel || null
        });
      },
      
      selectCell: (row, col) => {
        set({
          selectedCell: { row, col },
          selectedNumber: null
        });
      },
      
      clearSelection: () => {
        set({
          selectedCell: null,
          selectedNumber: null
        });
      },
      
      setNumber: (num) => {
        const state = get();
        if (!state.selectedCell || state.isCompleted || state.isPaused) return;
        if (state.mistakes >= state.maxMistakes) return;
        
        const { row, col } = state.selectedCell;
        
        if (state.initialBoard[row][col] !== 0) return;
        
        if (state.isNoteMode) {
          const newNotes = cloneNotes(state.notes);
          if (num === 0) {
            newNotes[row][col].clear();
          } else {
            if (newNotes[row][col].has(num)) {
              newNotes[row][col].delete(num);
            } else {
              newNotes[row][col].add(num);
            }
          }
          
          const newEntry = {
            board: cloneBoard(state.board),
            notes: newNotes,
            mistakes: state.mistakes
          };
          
          const newHistory = state.history.slice(0, state.historyIndex + 1);
          newHistory.push(newEntry);
          
          set({
            notes: newNotes,
            history: newHistory,
            historyIndex: newHistory.length - 1
          });
        } else {
          const newBoard = cloneBoard(state.board);
          newBoard[row][col] = num;
          
          let newMistakes = state.mistakes;
          let isError = false;
          
          if (num !== 0 && state.solution[row][col] !== num) {
            newMistakes++;
            isError = true;
          }
          
          const { autoNotes } = useSettingsStore.getState();
          let newNotes = state.notes;
          
          if (autoNotes && num !== 0) {
            newNotes = cloneNotes(state.notes);
            
            for (let c = 0; c < 9; c++) {
              newNotes[row][c].delete(num);
            }
            
            for (let r = 0; r < 9; r++) {
              newNotes[r][col].delete(num);
            }
            
            const boxRow = Math.floor(row / 3) * 3;
            const boxCol = Math.floor(col / 3) * 3;
            for (let r = boxRow; r < boxRow + 3; r++) {
              for (let c = boxCol; c < boxCol + 3; c++) {
                newNotes[r][c].delete(num);
              }
            }
            
            newNotes[row][col].clear();
          }
          
          const isComplete = num !== 0 && isBoardComplete(newBoard);
          
          const newEntry = {
            board: newBoard,
            notes: newNotes ? cloneNotes(newNotes) : state.notes,
            mistakes: newMistakes
          };
          
          const newHistory = state.history.slice(0, state.historyIndex + 1);
          newHistory.push(newEntry);
          
          set({
            board: newBoard,
            notes: newNotes || state.notes,
            mistakes: newMistakes,
            history: newHistory,
            historyIndex: newHistory.length - 1,
            selectedNumber: num,
            isCompleted: isComplete
          });
        }
      },
      
      clearCell: () => {
        const state = get();
        if (!state.selectedCell || state.isCompleted || state.isPaused) return;
        
        const { row, col } = state.selectedCell;
        
        if (state.initialBoard[row][col] !== 0) return;
        
        const newBoard = cloneBoard(state.board);
        newBoard[row][col] = 0;
        
        const newEntry = {
          board: newBoard,
          notes: cloneNotes(state.notes),
          mistakes: state.mistakes
        };
        
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        newHistory.push(newEntry);
        
        set({
          board: newBoard,
          history: newHistory,
          historyIndex: newHistory.length - 1,
          selectedNumber: null
        });
      },
      
      toggleNoteMode: () => {
        set(state => ({ isNoteMode: !state.isNoteMode }));
      },
      
      setNoteMode: (isNoteMode) => {
        set({ isNoteMode });
      },
      
      undo: () => {
        const state = get();
        if (state.historyIndex <= 0) return;
        
        const newIndex = state.historyIndex - 1;
        const entry = state.history[newIndex];
        
        set({
          board: cloneBoard(entry.board),
          notes: cloneNotes(entry.notes),
          mistakes: entry.mistakes,
          historyIndex: newIndex,
          isCompleted: false
        });
      },
      
      redo: () => {
        const state = get();
        if (state.historyIndex >= state.history.length - 1) return;
        
        const newIndex = state.historyIndex + 1;
        const entry = state.history[newIndex];
        
        const isComplete = isBoardComplete(entry.board);
        
        set({
          board: cloneBoard(entry.board),
          notes: cloneNotes(entry.notes),
          mistakes: entry.mistakes,
          historyIndex: newIndex,
          isCompleted: isComplete
        });
      },
      
      useHint: () => {
        const state = get();
        if (state.hintsRemaining <= 0 || state.isCompleted || state.isPaused) return;
        
        const hint = getHint(state.board);
        if (!hint) return;
        
        const newBoard = cloneBoard(state.board);
        newBoard[hint.position.row][hint.position.col] = hint.value;
        
        const isComplete = isBoardComplete(newBoard);
        
        const newEntry = {
          board: newBoard,
          notes: cloneNotes(state.notes),
          mistakes: state.mistakes
        };
        
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        newHistory.push(newEntry);
        
        set({
          board: newBoard,
          selectedCell: hint.position,
          hintsRemaining: state.hintsRemaining - 1,
          history: newHistory,
          historyIndex: newHistory.length - 1,
          isCompleted: isComplete
        });
        
        return hint;
      },
      
      tick: () => {
        const state = get();
        if (state.isPaused || state.isCompleted) return;
        set({ time: state.time + 1 });
      },
      
      togglePause: () => {
        set(state => ({ isPaused: !state.isPaused }));
      },
      
      setPaused: (isPaused) => {
        set({ isPaused });
      },
      
      getHintMessage: () => {
        const state = get();
        const hint = getHint(state.board);
        return hint ? hint.reason : null;
      },
      
      exportPuzzle: () => {
        const state = get();
        return boardToString(state.initialBoard);
      },
      
      importPuzzle: (puzzleString) => {
        const board = stringToBoard(puzzleString);
        if (!board) return false;
        
        const result = solveSudoku(board);
        
        if (!result.solution) return false;
        
        const { errorLimit, hintsPerGame, autoNotes } = useSettingsStore.getState();
        const initialNotes = autoNotes ? computeAllNotes(board) : createEmptyNotes();
        
        const initialEntry = {
          board: cloneBoard(board),
          notes: cloneNotes(initialNotes),
          mistakes: 0
        };
        
        set({
          board: cloneBoard(board),
          initialBoard: cloneBoard(board),
          solution: result.solution,
          notes: initialNotes,
          selectedCell: null,
          selectedNumber: null,
          isNoteMode: false,
          mistakes: 0,
          maxMistakes: errorLimit,
          hintsRemaining: hintsPerGame,
          time: 0,
          isPaused: false,
          isCompleted: false,
          difficulty: 'custom',
          gameMode: 'classic',
          history: [initialEntry],
          historyIndex: 0,
          challengeLevel: null
        });
        
        return true;
      },
      
      canUndo: () => {
        return get().historyIndex > 0;
      },
      
      canRedo: () => {
        const state = get();
        return state.historyIndex < state.history.length - 1;
      },
      
      moveSelection: (direction) => {
        const state = get();
        if (!state.selectedCell) {
          set({ selectedCell: { row: 0, col: 0 } });
          return;
        }
        
        let { row, col } = state.selectedCell;
        
        switch (direction) {
          case 'up':
            row = Math.max(0, row - 1);
            break;
          case 'down':
            row = Math.min(8, row + 1);
            break;
          case 'left':
            col = Math.max(0, col - 1);
            break;
          case 'right':
            col = Math.min(8, col + 1);
            break;
        }
        
        set({ selectedCell: { row, col } });
      },
      
      getStarRating: () => {
        const state = get();
        if (!state.isCompleted) return 0;
        
        const time = state.time;
        const difficulty = state.difficulty;
        
        const timeTargets = {
          easy: [120, 240, 360],
          medium: [240, 480, 720],
          hard: [480, 720, 1200],
          expert: [720, 1200, 1800],
          custom: [300, 600, 900]
        };
        
        const targets = timeTargets[difficulty] || [300, 600, 900];
        
        if (time <= targets[0]) return 3;
        if (time <= targets[1]) return 2;
        if (time <= targets[2]) return 1;
        return 0;
      },
      
      resetGame: () => {
        const state = get();
        if (!state.initialBoard) return;
        
        const { autoNotes } = useSettingsStore.getState();
        const initialNotes = autoNotes ? computeAllNotes(state.initialBoard) : createEmptyNotes();
        
        const initialEntry = {
          board: cloneBoard(state.initialBoard),
          notes: cloneNotes(initialNotes),
          mistakes: 0
        };
        
        set({
          board: cloneBoard(state.initialBoard),
          notes: initialNotes,
          selectedCell: null,
          selectedNumber: null,
          isNoteMode: false,
          mistakes: 0,
          time: 0,
          isPaused: false,
          isCompleted: false,
          hintsRemaining: useSettingsStore.getState().hintsPerGame,
          history: [initialEntry],
          historyIndex: 0
        });
      },
      
      setSelectedNumber: (num) => {
        set({ selectedNumber: num });
      },
      
      hasActiveGame: () => {
        return get().board !== null;
      }
    }),
    {
      name: 'sudoku-game',
      partialize: (state) => ({
        board: state.board,
        initialBoard: state.initialBoard,
        solution: state.solution,
        notes: serializeNotes(state.notes),
        selectedCell: state.selectedCell,
        isNoteMode: state.isNoteMode,
        mistakes: state.mistakes,
        maxMistakes: state.maxMistakes,
        hintsRemaining: state.hintsRemaining,
        time: state.time,
        isPaused: state.isPaused,
        isCompleted: state.isCompleted,
        difficulty: state.difficulty,
        gameMode: state.gameMode,
        history: serializeHistory(state.history),
        historyIndex: state.historyIndex,
        challengeLevel: state.challengeLevel
      }),
      merge: (persistedState, currentState) => {
        const merged = { ...currentState, ...persistedState };
        if (persistedState && persistedState.notes) {
          merged.notes = deserializeNotes(persistedState.notes);
        }
        if (persistedState && persistedState.history) {
          merged.history = deserializeHistory(persistedState.history);
        }
        return merged;
      }
    }
  )
);
