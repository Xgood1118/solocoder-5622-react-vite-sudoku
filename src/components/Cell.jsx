import { useMemo } from 'react';
import { useGameStore } from '../stores/gameStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme, getFontSize, getBorderThickness } from '../lib/themes.js';
import { findConflicts, getBoxIndex } from '../utils/index.js';

export default function Cell({ row, col }) {
  const board = useGameStore(state => state.board);
  const initialBoard = useGameStore(state => state.initialBoard);
  const solution = useGameStore(state => state.solution);
  const notes = useGameStore(state => state.notes);
  const selectedCell = useGameStore(state => state.selectedCell);
  const selectedNumber = useGameStore(state => state.selectedNumber);
  const selectCell = useGameStore(state => state.selectCell);
  
  const themeName = useSettingsStore(state => state.theme);
  const fontSizeName = useSettingsStore(state => state.fontSize);
  const borderThicknessName = useSettingsStore(state => state.borderThickness);
  const bigNumbers = useSettingsStore(state => state.bigNumbers);
  const highlightSameNumber = useSettingsStore(state => state.highlightSameNumber);
  const highlightRowColBox = useSettingsStore(state => state.highlightRowColBox);
  
  const theme = getTheme(themeName);
  const fontSize = getFontSize(fontSizeName);
  const borderThickness = getBorderThickness(borderThicknessName);
  
  const value = board ? board[row][col] : 0;
  const isInitial = initialBoard && initialBoard[row][col] !== 0;
  const isSelected = selectedCell && selectedCell.row === row && selectedCell.col === col;
  
  const isInHighlight = useMemo(() => {
    if (!selectedCell || !highlightRowColBox) return false;
    if (isSelected) return false;
    
    const { row: selRow, col: selCol } = selectedCell;
    const sameRow = row === selRow;
    const sameCol = col === selCol;
    const sameBox = getBoxIndex(row, col) === getBoxIndex(selRow, selCol);
    
    return sameRow || sameCol || sameBox;
  }, [selectedCell, row, col, highlightRowColBox, isSelected]);
  
  const isSameNumber = useMemo(() => {
    if (!highlightSameNumber || !selectedNumber || selectedNumber === 0) return false;
    if (isSelected) return false;
    return value === selectedNumber;
  }, [value, selectedNumber, highlightSameNumber, isSelected]);
  
  const isError = useMemo(() => {
    if (!board || value === 0 || !solution) return false;
    return value !== solution[row][col];
  }, [value, solution, row, col, board]);
  
  const cellNotes = notes ? notes[row][col] : null;
  
  const handleClick = () => {
    selectCell(row, col);
  };
  
  const borderRight = (col + 1) % 3 === 0 && col !== 8 ? borderThickness.thick : borderThickness.thin;
  const borderBottom = (row + 1) % 3 === 0 && row !== 8 ? borderThickness.thick : borderThickness.thin;
  const borderTop = row === 0 ? borderThickness.thick : borderThickness.thin;
  const borderLeft = col === 0 ? borderThickness.thick : borderThickness.thin;
  
  let bgColor = theme.colors.cellBackground;
  if (isInitial) bgColor = theme.colors.cellInitial;
  if (isInHighlight) bgColor = theme.colors.cellHighlight;
  if (isSameNumber) bgColor = theme.colors.cellSameNumber;
  if (isSelected) bgColor = theme.colors.cellSelected;
  
  let textColor = theme.colors.textUser;
  if (isInitial) textColor = theme.colors.textInitial;
  if (isError) textColor = theme.colors.textError;
  
  const numberFontSize = bigNumbers ? fontSize.number : fontSize.number;
  const numberSize = bigNumbers ? `calc(${numberFontSize} * 1.2)` : numberFontSize;
  
  return (
    <div
      className="sudoku-cell"
      onClick={handleClick}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bgColor,
        borderTop: `${borderTop} solid ${theme.colors.borderThick}`,
        borderLeft: `${borderLeft} solid ${theme.colors.borderThick}`,
        borderRight: `${borderRight} solid ${col === 8 ? theme.colors.borderThick : theme.colors.border}`,
        borderBottom: `${borderBottom} solid ${row === 8 ? theme.colors.borderThick : theme.colors.border}`,
        cursor: 'pointer',
        userSelect: 'none',
        position: 'relative',
        boxSizing: 'border-box',
        transition: 'background-color 0.15s ease'
      }}
    >
      {value !== 0 ? (
        <span
          style={{
            fontSize: numberSize,
            fontWeight: isInitial ? 700 : 500,
            color: textColor,
            fontVariantNumeric: 'tabular-nums'
          }}
        >
          {value}
        </span>
      ) : cellNotes && cellNotes.size > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(3, 1fr)',
            width: '90%',
            height: '90%',
            fontSize: fontSize.note,
            color: theme.colors.textNote,
            placeItems: 'center'
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <span
              key={num}
              style={{
                visibility: cellNotes.has(num) ? 'visible' : 'hidden',
                fontSize: fontSize.note,
                lineHeight: 1
              }}
            >
              {num}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
