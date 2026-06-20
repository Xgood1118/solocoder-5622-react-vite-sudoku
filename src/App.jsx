import { useState, useEffect, useCallback } from 'react';
import Grid from './components/Grid.jsx';
import NumberPad from './components/NumberPad.jsx';
import GameHeader from './components/GameHeader.jsx';
import Toolbar from './components/Toolbar.jsx';
import WinDialog from './components/WinDialog.jsx';
import NewGame from './components/NewGame.jsx';
import Settings from './components/Settings.jsx';
import Stats from './components/Stats.jsx';
import ImportExport from './components/ImportExport.jsx';
import { useGameStore } from './stores/gameStore.js';
import { useSettingsStore } from './stores/settingsStore.js';
import { getTheme } from './lib/themes.js';

export default function App() {
  const [showNewGame, setShowNewGame] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showImportExport, setShowImportExport] = useState(false);
  
  const board = useGameStore(state => state.board);
  const newGame = useGameStore(state => state.newGame);
  const hasActiveGame = useGameStore(state => state.hasActiveGame);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  useEffect(() => {
    if (!hasActiveGame()) {
      const hash = window.location.hash.slice(1);
      if (hash.length === 81 && /^\d{81}$/.test(hash)) {
        const importPuzzle = useGameStore.getState().importPuzzle;
        importPuzzle(hash);
        return;
      }
      
      setShowNewGame(true);
    }
  }, [hasActiveGame]);
  
  const handleKeyDown = useCallback((e) => {
    const state = useGameStore.getState();
    if (!state.board || state.isPaused || state.isCompleted) return;
    
    const { 
      moveSelection, 
      setNumber, 
      clearCell, 
      toggleNoteMode, 
      undo, 
      redo, 
      clearSelection,
      isNoteMode
    } = state;
    
    if (e.ctrlKey && e.key === 'z') {
      e.preventDefault();
      undo();
      return;
    }
    
    if (e.ctrlKey && e.key === 'y') {
      e.preventDefault();
      redo();
      return;
    }
    
    if (e.key === 'Escape') {
      e.preventDefault();
      clearSelection();
      return;
    }
    
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      toggleNoteMode();
      return;
    }
    
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveSelection('up');
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveSelection('down');
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveSelection('left');
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveSelection('right');
      return;
    }
    
    if (e.key >= '1' && e.key <= '9') {
      e.preventDefault();
      setNumber(parseInt(e.key, 10));
      return;
    }
    
    if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
      e.preventDefault();
      if (isNoteMode) {
        setNumber(0);
      } else {
        clearCell();
      }
      return;
    }
  }, []);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
  
  return (
    <div
      className="app"
      style={{
        minHeight: '100vh',
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        transition: 'background-color 0.3s ease, color 0.3s ease'
      }}
    >
      <h1 style={{ margin: '0 0 20px 0', fontSize: '1.8rem', color: theme.colors.primary }}>
        数独游戏
      </h1>
      
      <Toolbar
        onNewGame={() => setShowNewGame(true)}
        onSettings={() => setShowSettings(true)}
        onStats={() => setShowStats(true)}
        onImportExport={() => setShowImportExport(true)}
      />
      
      {board && (
        <>
          <GameHeader />
          <Grid />
          <NumberPad />
        </>
      )}
      
      {!board && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            color: theme.colors.textSecondary
          }}
        >
          <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>开始新游戏</p>
          <button
            onClick={() => setShowNewGame(true)}
            style={{
              padding: '12px 32px',
              fontSize: '1.1rem',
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
      )}
      
      {showNewGame && (
        <NewGame onClose={() => setShowNewGame(false)} />
      )}
      
      {showSettings && (
        <Settings onClose={() => setShowSettings(false)} />
      )}
      
      {showStats && (
        <Stats onClose={() => setShowStats(false)} />
      )}
      
      {showImportExport && (
        <ImportExport onClose={() => setShowImportExport(false)} />
      )}
      
      <WinDialog />
      
      <div
        style={{
          marginTop: '20px',
          fontSize: '0.8rem',
          color: theme.colors.textSecondary,
          textAlign: 'center'
        }}
      >
        <p style={{ margin: '4px 0' }}>
          键盘操作：方向键移动 | 数字键填写 | N 切换笔记 | Ctrl+Z 撤销 | Esc 取消
        </p>
      </div>
    </div>
  );
}
