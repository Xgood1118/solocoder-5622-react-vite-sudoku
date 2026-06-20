import { useState } from 'react';
import { useGameStore } from '../stores/gameStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';
import { getDifficultyLabel } from '../utils/index.js';

const difficulties = ['easy', 'medium', 'hard', 'expert'];

export default function NewGame({ onClose }) {
  const newGame = useGameStore(state => state.newGame);
  const currentDifficulty = useGameStore(state => state.difficulty);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  const [selectedDifficulty, setSelectedDifficulty] = useState(currentDifficulty);
  const [symmetric, setSymmetric] = useState(true);
  
  const handleStart = () => {
    newGame({
      difficulty: selectedDifficulty,
      symmetric
    });
    if (onClose) onClose();
  };
  
  return (
    <div
      className="new-game-dialog-overlay"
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
      onClick={onClose}
    >
      <div
        className="new-game-dialog"
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: '16px',
          padding: '24px',
          minWidth: '300px',
          maxWidth: '90vw',
          color: theme.colors.text,
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
        }}
        onClick={e => e.stopPropagation()}
      >
        <h3 style={{ margin: '0 0 20px 0', textAlign: 'center' }}>
          选择难度
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          {difficulties.map(diff => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              style={{
                padding: '12px 20px',
                fontSize: '1rem',
                fontWeight: selectedDifficulty === diff ? 700 : 500,
                backgroundColor: selectedDifficulty === diff ? theme.colors.primary : theme.colors.background,
                color: selectedDifficulty === diff ? theme.colors.buttonText : theme.colors.text,
                border: `2px solid ${selectedDifficulty === diff ? theme.colors.primary : theme.colors.border}`,
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {getDifficultyLabel(diff)}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <span>对称模式</span>
          <button
            onClick={() => setSymmetric(!symmetric)}
            style={{
              width: '50px',
              height: '28px',
              borderRadius: '14px',
              backgroundColor: symmetric ? theme.colors.primary : theme.colors.border,
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              transition: 'background-color 0.2s ease'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '2px',
                left: symmetric ? '24px' : '2px',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: '#fff',
                transition: 'left 0.2s ease'
              }}
            />
          </button>
        </div>
        
        <button
          onClick={handleStart}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '1.1rem',
            fontWeight: 600,
            backgroundColor: theme.colors.primary,
            color: theme.colors.buttonText,
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          开始游戏
        </button>
      </div>
    </div>
  );
}
