import { useGameStore } from '../stores/gameStore.js';
import { useHistoryStore } from '../stores/historyStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';
import { formatTime, getDifficultyLabel } from '../utils/index.js';
import { useEffect, useState } from 'react';

export default function WinDialog() {
  const isCompleted = useGameStore(state => state.isCompleted);
  const time = useGameStore(state => state.time);
  const mistakes = useGameStore(state => state.mistakes);
  const difficulty = useGameStore(state => state.difficulty);
  const hintsRemaining = useGameStore(state => state.hintsRemaining);
  const getStarRating = useGameStore(state => state.getStarRating);
  const hintsPerGame = useSettingsStore(state => state.hintsPerGame);
  const newGame = useGameStore(state => state.newGame);
  
  const addRecord = useHistoryStore(state => state.addRecord);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  const [recordSaved, setRecordSaved] = useState(false);
  
  useEffect(() => {
    if (isCompleted && !recordSaved) {
      addRecord({
        difficulty,
        gameMode: 'classic',
        time,
        completed: true,
        mistakes,
        hintsUsed: hintsPerGame - hintsRemaining
      });
      setRecordSaved(true);
    }
  }, [isCompleted, recordSaved, addRecord, difficulty, time, mistakes, hintsPerGame, hintsRemaining]);
  
  if (!isCompleted) return null;
  
  const stars = getStarRating();
  
  const handleNewGame = () => {
    setRecordSaved(false);
    newGame({ difficulty });
  };
  
  return (
    <div
      className="win-dialog-overlay"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
    >
      <div
        className="win-dialog"
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: '16px',
          padding: '32px',
          minWidth: '300px',
          textAlign: 'center',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
          color: theme.colors.text
        }}
      >
        <h2 style={{ margin: '0 0 16px 0', fontSize: '1.8rem', color: theme.colors.primary }}>
          🎉 恭喜完成！
        </h2>
        
        <div style={{ margin: '20px 0', fontSize: '3rem' }}>
          {[1, 2, 3].map(i => (
            <span key={i} style={{ opacity: i <= stars ? 1 : 0.2 }}>
              ⭐
            </span>
          ))}
        </div>
        
        <div style={{ margin: '20px 0', fontSize: '1.1rem', lineHeight: 1.8 }}>
          <p style={{ margin: '8px 0' }}>
            难度：<strong>{getDifficultyLabel(difficulty)}</strong>
          </p>
          <p style={{ margin: '8px 0' }}>
            用时：<strong>{formatTime(time)}</strong>
          </p>
          <p style={{ margin: '8px 0' }}>
            错误：<strong>{mistakes} 次</strong>
          </p>
          <p style={{ margin: '8px 0' }}>
            提示：<strong>{hintsPerGame - hintsRemaining} 次</strong>
          </p>
        </div>
        
        <button
          onClick={handleNewGame}
          style={{
            padding: '12px 32px',
            fontSize: '1.1rem',
            fontWeight: 600,
            backgroundColor: theme.colors.primary,
            color: theme.colors.buttonText,
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            marginTop: '16px'
          }}
        >
          再来一局
        </button>
      </div>
    </div>
  );
}
