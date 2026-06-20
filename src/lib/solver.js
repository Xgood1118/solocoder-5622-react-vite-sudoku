import { 
  cloneBoard, 
  isValidPlacement, 
  getRowCells, 
  getColCells, 
  getBoxCells,
  getBoxIndex
} from '../utils/index.js';

function getCandidates(board, row, col) {
  if (board[row][col] !== 0) return [];
  const candidates = [];
  for (let num = 1; num <= 9; num++) {
    if (isValidPlacement(board, row, col, num)) {
      candidates.push(num);
    }
  }
  return candidates;
}

function findEmptyCell(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        return { row, col };
      }
    }
  }
  return null;
}

function findBestEmptyCell(board) {
  let bestCell = null;
  let minCandidates = 10;
  
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        const candidates = getCandidates(board, row, col);
        if (candidates.length < minCandidates) {
          minCandidates = candidates.length;
          bestCell = { row, col, candidates };
          if (minCandidates === 0) return bestCell;
          if (minCandidates === 1) return bestCell;
        }
      }
    }
  }
  
  return bestCell;
}

function backtrackSolve(board, countSolutions = false, maxSolutions = 2) {
  let solutionCount = 0;
  let solution = null;
  let steps = 0;
  
  function solve() {
    steps++;
    
    if (countSolutions && solutionCount >= maxSolutions) {
      return;
    }
    
    const cell = findBestEmptyCell(board);
    if (!cell) {
      solutionCount++;
      if (!countSolutions || solutionCount === 1) {
        solution = cloneBoard(board);
      }
      return;
    }
    
    if (cell.candidates.length === 0) {
      return;
    }
    
    for (const num of cell.candidates) {
      board[cell.row][cell.col] = num;
      solve();
      board[cell.row][cell.col] = 0;
      
      if (countSolutions && solutionCount >= maxSolutions) {
        return;
      }
      if (!countSolutions && solution) {
        return;
      }
    }
  }
  
  solve();
  
  return {
    solution,
    solutionCount,
    steps
  };
}

export function solveSudoku(board) {
  const boardCopy = cloneBoard(board);
  const result = backtrackSolve(boardCopy, false);
  return {
    solution: result.solution,
    steps: result.steps,
    techniques: ['backtracking']
  };
}

export function countSolutions(board, maxSolutions = 2) {
  const boardCopy = cloneBoard(board);
  const result = backtrackSolve(boardCopy, true, maxSolutions);
  return result.solutionCount;
}

export function hasUniqueSolution(board) {
  return countSolutions(board, 2) === 1;
}

function findNakedSingle(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        const candidates = getCandidates(board, row, col);
        if (candidates.length === 1) {
          return {
            position: { row, col },
            value: candidates[0],
            technique: 'naked_single',
            reason: `第${row + 1}行第${col + 1}列只有一个候选数 ${candidates[0]}`
          };
        }
      }
    }
  }
  return null;
}

function findHiddenSingle(board) {
  for (let num = 1; num <= 9; num++) {
    for (let row = 0; row < 9; row++) {
      const positions = [];
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0 && isValidPlacement(board, row, col, num)) {
          positions.push(col);
        }
      }
      if (positions.length === 1) {
        return {
          position: { row, col: positions[0] },
          value: num,
          technique: 'hidden_single_row',
          reason: `第${row + 1}行中 ${num} 只能放在第${positions[0] + 1}列`
        };
      }
    }
    
    for (let col = 0; col < 9; col++) {
      const positions = [];
      for (let row = 0; row < 9; row++) {
        if (board[row][col] === 0 && isValidPlacement(board, row, col, num)) {
          positions.push(row);
        }
      }
      if (positions.length === 1) {
        return {
          position: { row: positions[0], col },
          value: num,
          technique: 'hidden_single_col',
          reason: `第${col + 1}列中 ${num} 只能放在第${positions[0] + 1}行`
        };
      }
    }
    
    for (let box = 0; box < 9; box++) {
      const cells = getBoxCells(box);
      const positions = [];
      for (const cell of cells) {
        if (board[cell.row][cell.col] === 0 && 
            isValidPlacement(board, cell.row, cell.col, num)) {
          positions.push(cell);
        }
      }
      if (positions.length === 1) {
        return {
          position: positions[0],
          value: num,
          technique: 'hidden_single_box',
          reason: `第${box + 1}宫中 ${num} 只能放在第${positions[0].row + 1}行第${positions[0].col + 1}列`
        };
      }
    }
  }
  return null;
}

function findPointingPair(board) {
  for (let num = 1; num <= 9; num++) {
    for (let box = 0; box < 9; box++) {
      const cells = getBoxCells(box);
      const positions = [];
      for (const cell of cells) {
        if (board[cell.row][cell.col] === 0 && 
            isValidPlacement(board, cell.row, cell.col, num)) {
          positions.push(cell);
        }
      }
      
      if (positions.length >= 2 && positions.length <= 3) {
        const sameRow = positions.every(p => p.row === positions[0].row);
        const sameCol = positions.every(p => p.col === positions[0].col);
        
        if (sameRow) {
          const row = positions[0].row;
          for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0 && 
                getBoxIndex(row, col) !== box &&
                isValidPlacement(board, row, col, num)) {
              return {
                position: positions[0],
                value: num,
                technique: 'pointing_pair_row',
                reason: `第${row + 1}行的 ${num} 只在第${box + 1}宫出现，可排除该行其他位置的 ${num}`
              };
            }
          }
        }
        
        if (sameCol) {
          const col = positions[0].col;
          for (let row = 0; row < 9; row++) {
            if (board[row][col] === 0 && 
                getBoxIndex(row, col) !== box &&
                isValidPlacement(board, row, col, num)) {
              return {
                position: positions[0],
                value: num,
                technique: 'pointing_pair_col',
                reason: `第${col + 1}列的 ${num} 只在第${box + 1}宫出现，可排除该列其他位置的 ${num}`
              };
            }
          }
        }
      }
    }
  }
  return null;
}

export function getLogicalHint(board) {
  let hint = findNakedSingle(board);
  if (hint) return hint;
  
  hint = findHiddenSingle(board);
  if (hint) return hint;
  
  hint = findPointingPair(board);
  if (hint) return hint;
  
  return null;
}

export function getHint(board) {
  const logicalHint = getLogicalHint(board);
  if (logicalHint) {
    return logicalHint;
  }
  
  const result = solveSudoku(board);
  if (result.solution) {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0) {
          return {
            position: { row, col },
            value: result.solution[row][col],
            technique: 'hint',
            reason: '提示'
          };
        }
      }
    }
  }
  
  return null;
}

export function evaluateDifficulty(board) {
  const result = solveSudoku(board);
  const steps = result.steps;
  
  let nakedSingles = 0;
  let hiddenSingles = 0;
  const testBoard = cloneBoard(board);
  
  while (true) {
    let hint = findNakedSingle(testBoard);
    if (hint) {
      nakedSingles++;
      testBoard[hint.position.row][hint.position.col] = hint.value;
      continue;
    }
    
    hint = findHiddenSingle(testBoard);
    if (hint) {
      hiddenSingles++;
      testBoard[hint.position.row][hint.position.col] = hint.value;
      continue;
    }
    
    break;
  }
  
  const emptyCount = board.flat().filter(v => v === 0).length;
  
  let difficulty = 'easy';
  if (steps > 10000 || emptyCount > 55) {
    difficulty = 'expert';
  } else if (steps > 1000 || emptyCount > 50) {
    difficulty = 'hard';
  } else if (steps > 100 || emptyCount > 45) {
    difficulty = 'medium';
  }
  
  return {
    difficulty,
    steps,
    emptyCount,
    nakedSingles,
    hiddenSingles
  };
}

export function computeAllNotes(board) {
  const notes = Array(9).fill(null).map(() => 
    Array(9).fill(null).map(() => new Set())
  );
  
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValidPlacement(board, row, col, num)) {
            notes[row][col].add(num);
          }
        }
      }
    }
  }
  
  return notes;
}

export function isBoardComplete(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) return false;
    }
  }
  return true;
}

export function isBoardValid(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] !== 0) {
        if (!isValidPlacement(board, row, col, board[row][col])) {
          return false;
        }
      }
    }
  }
  return true;
}
