import Cell from './Cell.jsx';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';

export default function Grid() {
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  return (
    <div
      className="sudoku-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(9, 1fr)',
        gridTemplateRows: 'repeat(9, 1fr)',
        width: 'min(90vw, 500px)',
        height: 'min(90vw, 500px)',
        aspectRatio: '1 / 1',
        backgroundColor: theme.colors.borderThick,
        borderRadius: '4px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
      }}
    >
      {Array(9).fill(null).map((_, row) =>
        Array(9).fill(null).map((_, col) => (
          <Cell key={`${row}-${col}`} row={row} col={col} />
        ))
      )}
    </div>
  );
}
