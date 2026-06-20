import { useEffect } from 'react';
import { useGameStore } from '../stores/gameStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';
import { formatTime } from '../utils/index.js';

export default function Timer() {
  const time = useGameStore(state => state.time);
  const isPaused = useGameStore(state => state.isPaused);
  const isCompleted = useGameStore(state => state.isCompleted);
  const tick = useGameStore(state => state.tick);
  
  const showTimer = useSettingsStore(state => state.showTimer);
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  useEffect(() => {
    if (isPaused || isCompleted) return;
    
    const interval = setInterval(() => {
      tick();
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isPaused, isCompleted, tick]);
  
  if (!showTimer) return null;
  
  return (
    <div
      className="timer"
      style={{
        fontSize: '1.5rem',
        fontWeight: 600,
        color: theme.colors.text,
        fontVariantNumeric: 'tabular-nums',
        minWidth: '80px',
        textAlign: 'center'
      }}
    >
      {formatTime(time)}
    </div>
  );
}
