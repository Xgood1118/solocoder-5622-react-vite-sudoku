import Timer from './Timer.jsx';
import { useGameStore } from '../stores/gameStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';
import { getDifficultyLabel } from '../utils/index.js';

export default function GameHeader() {
  const difficulty = useGameStore(state => state.difficulty);
  const mistakes = useGameStore(state => state.mistakes);
  const maxMistakes = useGameStore(state => state.maxMistakes);
  const hintsRemaining = useGameStore(state => state.hintsRemaining);
  const isPaused = useGameStore(state => state.isPaused);
  const isCompleted = useGameStore(state => state.isCompleted);
  const togglePause = useGameStore(state => state.togglePause);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  return (
    <div
      className="game-header"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 'min(90vw, 500px)',
        marginBottom: '16px',
        padding: '12px 16px',
        backgroundColor: theme.colors.surface,
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: theme.colors.textSecondary }}>难度</span>
        <span style={{ fontWeight: 600, color: theme.colors.text }}>{getDifficultyLabel(difficulty)}</span>
      </div>
      
      <Timer />
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: theme.colors.textSecondary }}>错误</span>
        <span style={{ fontWeight: 600, color: mistakes >= maxMistakes ? '#e74c3c' : theme.colors.text }}>
          {mistakes}/{maxMistakes}
        </span>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: theme.colors.textSecondary }}>提示</span>
        <span style={{ fontWeight: 600, color: theme.colors.text }}>{hintsRemaining}</span>
      </div>
      
      <button
        onClick={togglePause}
        disabled={isCompleted}
        style={{
          padding: '6px 12px',
          fontSize: '0.9rem',
          backgroundColor: theme.colors.primary,
          color: theme.colors.buttonText,
          border: 'none',
          borderRadius: '6px',
          cursor: isCompleted ? 'not-allowed' : 'pointer',
          opacity: isCompleted ? 0.5 : 1
        }}
      >
        {isPaused ? '继续' : '暂停'}
      </button>
    </div>
  );
}
