import { 
  cloneBoard, 
  shuffleArray, 
  seededRandom, 
  getDifficultyClueRange,
  isValidPlacement
} from '../utils/index.js';
import { solveSudoku, hasUniqueSolution, evaluateDifficulty } from './solver.js';

function generateFullSolution(random = Math.random) {
  const board = Array(9).fill(null).map(() => Array(9).fill(0));
  
  function solve() {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0) {
          const nums = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9], random);
          for (const num of nums) {
            if (isValidPlacement(board, row, col, num)) {
              board[row][col] = num;
              if (solve()) {
                return true;
              }
              board[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }
  
  solve();
  return board;
}

function getSymmetricPosition(row, col) {
  return {
    row: 8 - row,
    col: 8 - col
  };
}

function getCellOrder(random = Math.random, symmetric = false) {
  const cells = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      cells.push({ row, col });
    }
  }
  
  const shuffled = shuffleArray(cells, random);
  
  if (symmetric) {
    const unique = [];
    const seen = new Set();
    
    for (const cell of shuffled) {
      const key = `${cell.row},${cell.col}`;
      const symPos = getSymmetricPosition(cell.row, cell.col);
      const symKey = `${symPos.row},${symPos.col}`;
      
      if (!seen.has(key) && !seen.has(symKey)) {
        unique.push(cell);
        seen.add(key);
        seen.add(symKey);
      }
    }
    
    return unique;
  }
  
  return shuffled;
}

function removeNumbers(solution, targetClues, symmetric = false, random = Math.random, requireUnique = true) {
  const board = cloneBoard(solution);
  const cellOrder = getCellOrder(random, symmetric);
  
  let clues = 81;
  let index = 0;
  
  while (clues > targetClues && index < cellOrder.length) {
    const cell = cellOrder[index];
    index++;
    
    if (board[cell.row][cell.col] === 0) continue;
    
    const backup = board[cell.row][cell.col];
    board[cell.row][cell.col] = 0;
    
    let cellsRemoved = 1;
    
    if (symmetric) {
      const symPos = getSymmetricPosition(cell.row, cell.col);
      if (board[symPos.row][symPos.col] !== 0) {
        const symBackup = board[symPos.row][symPos.col];
        board[symPos.row][symPos.col] = 0;
        cellsRemoved = 2;
        
        if (requireUnique && !hasUniqueSolution(board)) {
          board[cell.row][cell.col] = backup;
          board[symPos.row][symPos.col] = symBackup;
          continue;
        }
        
        clues -= cellsRemoved;
        continue;
      }
    }
    
    if (requireUnique && !hasUniqueSolution(board)) {
      board[cell.row][cell.col] = backup;
      continue;
    }
    
    clues -= cellsRemoved;
  }
  
  return board;
}

export function generateSudoku(options = {}) {
  const {
    difficulty = 'medium',
    symmetric = true,
    customClues,
    seed
  } = options;
  
  const random = seed !== undefined ? seededRandom(seed) : Math.random;
  
  const [minClues, maxClues] = getDifficultyClueRange(difficulty);
  const targetClues = customClues !== undefined 
    ? customClues 
    : Math.floor(random() * (maxClues - minClues + 1)) + minClues;
  
  const solution = generateFullSolution(random);
  
  const puzzle = removeNumbers(solution, targetClues, symmetric, random, true);
  
  const actualClues = puzzle.flat().filter(v => v !== 0).length;
  const evaluation = evaluateDifficulty(puzzle);
  
  return {
    puzzle,
    solution,
    clues: actualClues,
    difficulty: evaluation.difficulty,
    evaluation
  };
}

export function generateDailyPuzzle(date, variant = 'base') {
  const seedBase = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const variantOffset = variant === 'base' ? 0 : variant.charCodeAt(0);
  const seed = seedBase + variantOffset * 1000;
  
  const difficulties = ['easy', 'medium', 'hard', 'expert'];
  const difficultyIndex = Math.floor((seed % 100) / 25);
  const difficulty = difficulties[Math.min(difficultyIndex, difficulties.length - 1)];
  
  return generateSudoku({
    difficulty,
    symmetric: true,
    seed
  });
}

export function generateChallengePuzzles(count = 10, seed = Date.now()) {
  const puzzles = [];
  const random = seededRandom(seed);
  
  const difficultyLevels = ['easy', 'easy', 'medium', 'medium', 'medium', 'hard', 'hard', 'hard', 'expert', 'expert'];
  
  for (let i = 0; i < count; i++) {
    const levelSeed = Math.floor(random() * 1000000) + i * 1000;
    const puzzle = generateSudoku({
      difficulty: difficultyLevels[i],
      symmetric: true,
      seed: levelSeed
    });
    puzzles.push(puzzle);
  }
  
  return puzzles;
}

export function generateCustomPuzzle(clues, symmetric = true, seed) {
  const safeClues = Math.max(22, Math.min(70, clues));
  
  return generateSudoku({
    difficulty: 'custom',
    symmetric,
    customClues: safeClues,
    seed
  });
}
