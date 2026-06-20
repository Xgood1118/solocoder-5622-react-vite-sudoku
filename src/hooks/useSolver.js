import { useCallback } from 'react';
import { 
  solveSudoku, 
  hasUniqueSolution, 
  getHint, 
  getLogicalHint,
  evaluateDifficulty,
  computeAllNotes,
  isBoardComplete,
  isBoardValid
} from '../lib/solver.js';

export function useSolver() {
  const solve = useCallback((board) => {
    return solveSudoku(board);
  }, []);
  
  const checkUniqueSolution = useCallback((board) => {
    return hasUniqueSolution(board);
  }, []);
  
  const getHintForBoard = useCallback((board) => {
    return getHint(board);
  }, []);
  
  const getLogicalHintForBoard = useCallback((board) => {
    return getLogicalHint(board);
  }, []);
  
  const evaluate = useCallback((board) => {
    return evaluateDifficulty(board);
  }, []);
  
  const computeNotes = useCallback((board) => {
    return computeAllNotes(board);
  }, []);
  
  const checkComplete = useCallback((board) => {
    return isBoardComplete(board);
  }, []);
  
  const checkValid = useCallback((board) => {
    return isBoardValid(board);
  }, []);
  
  return {
    solve,
    checkUniqueSolution,
    getHint: getHintForBoard,
    getLogicalHint: getLogicalHintForBoard,
    evaluateDifficulty: evaluate,
    computeNotes,
    isBoardComplete: checkComplete,
    isBoardValid: checkValid
  };
}
