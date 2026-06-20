import { useCallback } from 'react';
import { 
  generateSudoku, 
  generateDailyPuzzle, 
  generateChallengePuzzles,
  generateCustomPuzzle
} from '../lib/generator.js';

export function useGenerator() {
  const generate = useCallback((options = {}) => {
    return generateSudoku(options);
  }, []);
  
  const generateDaily = useCallback((date, variant = 'base') => {
    return generateDailyPuzzle(date, variant);
  }, []);
  
  const generateChallenge = useCallback((count = 10, seed = Date.now()) => {
    return generateChallengePuzzles(count, seed);
  }, []);
  
  const generateCustom = useCallback((clues, symmetric = true, seed) => {
    return generateCustomPuzzle(clues, symmetric, seed);
  }, []);
  
  return {
    generate,
    generateDaily,
    generateChallenge,
    generateCustom
  };
}
