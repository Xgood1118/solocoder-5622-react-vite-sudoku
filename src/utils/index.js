export function createEmptyBoard() {
  return Array(9).fill(null).map(() => Array(9).fill(0));
}

export function createEmptyNotes() {
  return Array(9).fill(null).map(() => 
    Array(9).fill(null).map(() => new Set())
  );
}

export function cloneBoard(board) {
  return board.map(row => [...row]);
}

export function cloneNotes(notes) {
  return notes.map(row => 
    row.map(cell => new Set(cell))
  );
}

export function getBoxIndex(row, col) {
  return Math.floor(row / 3) * 3 + Math.floor(col / 3);
}

export function getBoxCells(boxIndex) {
  const startRow = Math.floor(boxIndex / 3) * 3;
  const startCol = (boxIndex % 3) * 3;
  const cells = [];
  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      cells.push({ row: r, col: c });
    }
  }
  return cells;
}

export function getRowCells(row) {
  return Array(9).fill(null).map((_, col) => ({ row, col }));
}

export function getColCells(col) {
  return Array(9).fill(null).map((_, row) => ({ row, col }));
}

export function isValidPlacement(board, row, col, num) {
  for (let c = 0; c < 9; c++) {
    if (c !== col && board[row][c] === num) return false;
  }
  
  for (let r = 0; r < 9; r++) {
    if (r !== row && board[r][col] === num) return false;
  }
  
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === num) return false;
    }
  }
  
  return true;
}

export function findConflicts(board, row, col, num) {
  const conflicts = [];
  
  if (num === 0) return conflicts;
  
  for (let c = 0; c < 9; c++) {
    if (c !== col && board[row][c] === num) {
      conflicts.push({ row, col: c });
    }
  }
  
  for (let r = 0; r < 9; r++) {
    if (r !== row && board[r][col] === num) {
      conflicts.push({ row: r, col });
    }
  }
  
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === num) {
        if (!conflicts.some(conf => conf.row === r && conf.col === c)) {
          conflicts.push({ row: r, col: c });
        }
      }
    }
  }
  
  return conflicts;
}

export function boardToString(board) {
  return board.flat().join('');
}

export function stringToBoard(str) {
  if (str.length !== 81) return null;
  const board = createEmptyBoard();
  for (let i = 0; i < 81; i++) {
    const row = Math.floor(i / 9);
    const col = i % 9;
    const num = parseInt(str[i], 10);
    if (num >= 0 && num <= 9) {
      board[row][col] = num;
    } else {
      return null;
    }
  }
  return board;
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function seededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function shuffleArray(array, random = Math.random) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function dateToSeed(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return year * 10000 + month * 100 + day;
}

export function getDifficultyLabel(difficulty) {
  const labels = {
    easy: '简单',
    medium: '中等',
    hard: '困难',
    expert: '专家',
    custom: '自定义'
  };
  return labels[difficulty] || difficulty;
}

export function getDifficultyClueRange(difficulty) {
  const ranges = {
    easy: [35, 40],
    medium: [30, 34],
    hard: [25, 29],
    expert: [22, 24],
    custom: [30, 30]
  };
  return ranges[difficulty] || [30, 34];
}

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
