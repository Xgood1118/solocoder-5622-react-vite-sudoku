import { useCallback, useEffect, useRef } from 'react';
import { useGameStore } from '../stores/gameStore.js';

export function useGame() {
  const board = useGameStore(state => state.board);
  const initialBoard = useGameStore(state => state.initialBoard);
  const solution = useGameStore(state => state.solution);
  const notes = useGameStore(state => state.notes);
  const selectedCell = useGameStore(state => state.selectedCell);
  const selectedNumber = useGameStore(state => state.selectedNumber);
  const isNoteMode = useGameStore(state => state.isNoteMode);
  const mistakes = useGameStore(state => state.mistakes);
  const maxMistakes = useGameStore(state => state.maxMistakes);
  const hintsRemaining = useGameStore(state => state.hintsRemaining);
  const time = useGameStore(state => state.time);
  const isPaused = useGameStore(state => state.isPaused);
  const isCompleted = useGameStore(state => state.isCompleted);
  const difficulty = useGameStore(state => state.difficulty);
  const gameMode = useGameStore(state => state.gameMode);
  const challengeLevel = useGameStore(state => state.challengeLevel);
  
  const newGame = useGameStore(state => state.newGame);
  const selectCell = useGameStore(state => state.selectCell);
  const clearSelection = useGameStore(state => state.clearSelection);
  const setNumber = useGameStore(state => state.setNumber);
  const clearCell = useGameStore(state => state.clearCell);
  const toggleNoteMode = useGameStore(state => state.toggleNoteMode);
  const setNoteMode = useGameStore(state => state.setNoteMode);
  const undo = useGameStore(state => state.undo);
  const redo = useGameStore(state => state.redo);
  const useHint = useGameStore(state => state.useHint);
  const tick = useGameStore(state => state.tick);
  const togglePause = useGameStore(state => state.togglePause);
  const setPaused = useGameStore(state => state.setPaused);
  const resetGame = useGameStore(state => state.resetGame);
  const moveSelection = useGameStore(state => state.moveSelection);
  const canUndo = useGameStore(state => state.canUndo);
  const canRedo = useGameStore(state => state.canRedo);
  const hasActiveGame = useGameStore(state => state.hasActiveGame);
  const getStarRating = useGameStore(state => state.getStarRating);
  const exportPuzzle = useGameStore(state => state.exportPuzzle);
  const importPuzzle = useGameStore(state => state.importPuzzle);
  
  return {
    board,
    initialBoard,
    solution,
    notes,
    selectedCell,
    selectedNumber,
    isNoteMode,
    mistakes,
    maxMistakes,
    hintsRemaining,
    time,
    isPaused,
    isCompleted,
    difficulty,
    gameMode,
    challengeLevel,
    
    newGame,
    selectCell,
    clearSelection,
    setNumber,
    clearCell,
    toggleNoteMode,
    setNoteMode,
    undo,
    redo,
    useHint,
    tick,
    togglePause,
    setPaused,
    resetGame,
    moveSelection,
    canUndo,
    canRedo,
    hasActiveGame,
    getStarRating,
    exportPuzzle,
    importPuzzle
  };
}

export function useGameTimer() {
  const isPaused = useGameStore(state => state.isPaused);
  const isCompleted = useGameStore(state => state.isCompleted);
  const tick = useGameStore(state => state.tick);
  
  const intervalRef = useRef(null);
  
  useEffect(() => {
    if (isPaused || isCompleted) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }
    
    intervalRef.current = setInterval(() => {
      tick();
    }, 1000);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, isCompleted, tick]);
}

export function useKeyboardControls() {
  const game = useGame();
  
  const handleKeyDown = useCallback((e) => {
    if (!game.board || game.isPaused || game.isCompleted) return;
    
    if (e.ctrlKey && e.key === 'z') {
      e.preventDefault();
      game.undo();
      return;
    }
    
    if (e.ctrlKey && e.key === 'y') {
      e.preventDefault();
      game.redo();
      return;
    }
    
    if (e.key === 'Escape') {
      e.preventDefault();
      game.clearSelection();
      return;
    }
    
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      game.toggleNoteMode();
      return;
    }
    
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      game.moveSelection('up');
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      game.moveSelection('down');
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      game.moveSelection('left');
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      game.moveSelection('right');
      return;
    }
    
    if (e.key >= '1' && e.key <= '9') {
      e.preventDefault();
      game.setNumber(parseInt(e.key, 10));
      return;
    }
    
    if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
      e.preventDefault();
      if (game.isNoteMode) {
        game.setNumber(0);
      } else {
        game.clearCell();
      }
      return;
    }
  }, [game]);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
