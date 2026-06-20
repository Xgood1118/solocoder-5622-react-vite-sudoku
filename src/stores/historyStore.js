import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateId } from '../utils/index.js';
import { startOfDay, startOfWeek, startOfMonth, isSameDay, isSameWeek, isSameMonth, differenceInDays } from 'date-fns';

const initialStats = {
  totalGames: 0,
  totalCompleted: 0,
  averageTime: {
    easy: 0,
    medium: 0,
    hard: 0,
    expert: 0,
    custom: 0
  },
  winRate: {
    easy: 0,
    medium: 0,
    hard: 0,
    expert: 0,
    custom: 0
  },
  bestTime: {
    easy: Infinity,
    medium: Infinity,
    hard: Infinity,
    expert: Infinity,
    custom: Infinity
  },
  currentStreak: 0,
  longestStreak: 0,
  gamesByDifficulty: {
    easy: 0,
    medium: 0,
    hard: 0,
    expert: 0,
    custom: 0
  },
  completedByDifficulty: {
    easy: 0,
    medium: 0,
    hard: 0,
    expert: 0,
    custom: 0
  },
  totalTimeByDifficulty: {
    easy: 0,
    medium: 0,
    hard: 0,
    expert: 0,
    custom: 0
  }
};

export const useHistoryStore = create(
  persist(
    (set, get) => ({
      records: [],
      stats: { ...initialStats },
      lastPlayedDate: null,
      
      addRecord: (record) => {
        const newRecord = {
          id: generateId(),
          date: new Date().toISOString(),
          ...record
        };
        
        const { records, stats } = get();
        const newRecords = [newRecord, ...records];
        
        const newStats = calculateStats(newRecords);
        
        set({
          records: newRecords,
          stats: newStats,
          lastPlayedDate: new Date().toISOString()
        });
        
        return newRecord;
      },
      
      clearHistory: () => set({
        records: [],
        stats: { ...initialStats },
        lastPlayedDate: null
      }),
      
      getRecordsByDateRange: (startDate, endDate) => {
        const { records } = get();
        return records.filter(r => {
          const date = new Date(r.date);
          return date >= startDate && date <= endDate;
        });
      },
      
      getDailyRecords: (date) => {
        const { records } = get();
        return records.filter(r => isSameDay(new Date(r.date), date));
      },
      
      getWeeklyRecords: (date) => {
        const { records } = get();
        return records.filter(r => isSameWeek(new Date(r.date), date));
      },
      
      getMonthlyRecords: (date) => {
        const { records } = get();
        return records.filter(r => isSameMonth(new Date(r.date), date));
      },
      
      getStreak: () => {
        const { records } = get();
        if (records.length === 0) return 0;
        
        let streak = 0;
        let currentDate = startOfDay(new Date());
        
        const completedDates = new Set();
        records.filter(r => r.completed).forEach(r => {
          completedDates.add(startOfDay(new Date(r.date)).getTime());
        });
        
        while (completedDates.has(currentDate.getTime())) {
          streak++;
          currentDate = startOfDay(new Date(currentDate.getTime() - 24 * 60 * 60 * 1000));
        }
        
        return streak;
      }
    }),
    {
      name: 'sudoku-history'
    }
  )
);

function calculateStats(records) {
  const stats = { ...initialStats };
  
  const completedByDifficulty = {
    easy: 0, medium: 0, hard: 0, expert: 0, custom: 0
  };
  const totalTimeByDifficulty = {
    easy: 0, medium: 0, hard: 0, expert: 0, custom: 0
  };
  const bestTimeByDifficulty = {
    easy: Infinity, medium: Infinity, hard: Infinity, expert: Infinity, custom: Infinity
  };
  const gamesByDifficulty = {
    easy: 0, medium: 0, hard: 0, expert: 0, custom: 0
  };
  
  records.forEach(record => {
    stats.totalGames++;
    gamesByDifficulty[record.difficulty] = (gamesByDifficulty[record.difficulty] || 0) + 1;
    
    if (record.completed) {
      stats.totalCompleted++;
      completedByDifficulty[record.difficulty] = (completedByDifficulty[record.difficulty] || 0) + 1;
      totalTimeByDifficulty[record.difficulty] = (totalTimeByDifficulty[record.difficulty] || 0) + record.time;
      
      if (record.time < bestTimeByDifficulty[record.difficulty]) {
        bestTimeByDifficulty[record.difficulty] = record.time;
      }
    }
  });
  
  ['easy', 'medium', 'hard', 'expert', 'custom'].forEach(diff => {
    const completed = completedByDifficulty[diff] || 0;
    const total = gamesByDifficulty[diff] || 0;
    
    stats.averageTime[diff] = completed > 0 ? Math.round(totalTimeByDifficulty[diff] / completed) : 0;
    stats.winRate[diff] = total > 0 ? Math.round((completed / total) * 100) : 0;
    stats.bestTime[diff] = bestTimeByDifficulty[diff] === Infinity ? 0 : bestTimeByDifficulty[diff];
    stats.gamesByDifficulty[diff] = total;
    stats.completedByDifficulty[diff] = completed;
    stats.totalTimeByDifficulty[diff] = totalTimeByDifficulty[diff];
  });
  
  const completedRecords = records.filter(r => r.completed).sort((a, b) => new Date(a.date) - new Date(b.date));
  
  let currentStreak = 0;
  let longestStreak = 0;
  let lastDate = null;
  
  const completedDates = new Set();
  completedRecords.forEach(r => {
    completedDates.add(startOfDay(new Date(r.date)).getTime());
  });
  
  let checkDate = startOfDay(new Date());
  while (completedDates.has(checkDate.getTime())) {
    currentStreak++;
    checkDate = startOfDay(new Date(checkDate.getTime() - 24 * 60 * 60 * 1000));
  }
  
  const sortedDates = Array.from(completedDates).sort((a, b) => a - b);
  let tempStreak = 0;
  let prevDate = null;
  
  sortedDates.forEach(date => {
    if (prevDate === null) {
      tempStreak = 1;
    } else {
      const diffDays = differenceInDays(new Date(date), new Date(prevDate));
      if (diffDays === 1) {
        tempStreak++;
      } else {
        tempStreak = 1;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);
    prevDate = date;
  });
  
  stats.currentStreak = currentStreak;
  stats.longestStreak = longestStreak;
  
  return stats;
}
