import { useGameStore } from '../stores/gameStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';

export default function NumberPad() {
  const setNumber = useGameStore(state => state.setNumber);
  const clearCell = useGameStore(state => state.clearCell);
  const isNoteMode = useGameStore(state => state.isNoteMode);
  const toggleNoteMode = useGameStore(state => state.toggleNoteMode);
  const selectedNumber = useGameStore(state => state.selectedNumber);
  const isCompleted = useGameStore(state => state.isCompleted);
  const isPaused = useGameStore(state => state.isPaused);
  const useHint = useGameStore(state => state.useHint);
  const hintsRemaining = useGameStore(state => state.hintsRemaining);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  const disabled = isCompleted || isPaused;
  
  const handleNumberClick = (num) => {
    if (disabled) return;
    setNumber(num);
  };
  
  const handleClear = () => {
    if (disabled) return;
    clearCell();
  };
  
  const buttonStyle = (num) => ({
    flex: 1,
    minWidth: '40px',
    height: '50px',
    fontSize: '1.5rem',
    fontWeight: selectedNumber === num ? 700 : 500,
    backgroundColor: selectedNumber === num ? theme.colors.primary : theme.colors.surface,
    color: selectedNumber === num ? theme.colors.buttonText : theme.colors.text,
    border: `2px solid ${theme.colors.border}`,
    borderRadius: '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.15s ease'
  });
  
  const actionButtonStyle = (active = false) => ({
    flex: 1,
    minWidth: '40px',
    height: '50px',
    fontSize: '0.9rem',
    fontWeight: active ? 700 : 500,
    backgroundColor: active ? theme.colors.primary : theme.colors.surface,
    color: active ? theme.colors.buttonText : theme.colors.text,
    border: `2px solid ${theme.colors.border}`,
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.15s ease'
  });
  
  return (
    <div
      className="number-pad"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        width: 'min(90vw, 500px)',
        marginTop: '16px'
      }}
    >
      <div style={{ display: 'flex', gap: '6px' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <button
            key={num}
            onClick={() => handleNumberClick(num)}
            style={buttonStyle(num)}
            disabled={disabled}
          >
            {num}
          </button>
        ))}
      </div>
      
      <div style={{ display: 'flex', gap: '6px' }}>
        <button
          onClick={handleClear}
          style={actionButtonStyle(false)}
          disabled={disabled}
        >
          清除
        </button>
        <button
          onClick={toggleNoteMode}
          style={actionButtonStyle(isNoteMode)}
        >
          {isNoteMode ? '笔记开' : '笔记关'}
        </button>
        <button
          onClick={useHint}
          disabled={disabled || hintsRemaining <= 0}
          style={{
            ...actionButtonStyle(false),
            opacity: disabled || hintsRemaining <= 0 ? 0.5 : 1,
            cursor: disabled || hintsRemaining <= 0 ? 'not-allowed' : 'pointer'
          }}
        >
          提示 ({hintsRemaining})
        </button>
      </div>
    </div>
  );
}
