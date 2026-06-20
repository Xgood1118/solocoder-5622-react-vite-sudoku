import { useGameStore } from '../stores/gameStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';

export default function Toolbar({ onNewGame, onSettings, onStats, onImportExport }) {
  const undo = useGameStore(state => state.undo);
  const redo = useGameStore(state => state.redo);
  const useHint = useGameStore(state => state.useHint);
  const resetGame = useGameStore(state => state.resetGame);
  const canUndo = useGameStore(state => state.canUndo);
  const canRedo = useGameStore(state => state.canRedo);
  const hintsRemaining = useGameStore(state => state.hintsRemaining);
  const isPaused = useGameStore(state => state.isPaused);
  const isCompleted = useGameStore(state => state.isCompleted);
  const board = useGameStore(state => state.board);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  const hasGame = board !== null;
  const disabled = !hasGame || isPaused || isCompleted;
  
  const ToolButton = ({ onClick, disabled: btnDisabled, children, title }) => (
    <button
      onClick={onClick}
      disabled={btnDisabled}
      title={title}
      style={{
        padding: '8px 12px',
        fontSize: '0.9rem',
        backgroundColor: btnDisabled ? theme.colors.background : theme.colors.surface,
        color: btnDisabled ? theme.colors.textSecondary : theme.colors.text,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '6px',
        cursor: btnDisabled ? 'not-allowed' : 'pointer',
        opacity: btnDisabled ? 0.5 : 1,
        transition: 'all 0.15s ease'
      }}
    >
      {children}
    </button>
  );
  
  return (
    <div
      className="toolbar"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        width: 'min(90vw, 500px)',
        marginBottom: '16px',
        justifyContent: 'center'
      }}
    >
      <ToolButton onClick={onNewGame} title="新游戏">
        🆕 新游戏
      </ToolButton>
      <ToolButton onClick={undo} disabled={!canUndo()} title="撤销 (Ctrl+Z)">
        ↩ 撤销
      </ToolButton>
      <ToolButton onClick={redo} disabled={!canRedo()} title="重做 (Ctrl+Y)">
        ↪ 重做
      </ToolButton>
      <ToolButton
        onClick={useHint}
        disabled={disabled || hintsRemaining <= 0}
        title={`提示 (剩余 ${hintsRemaining} 次)`}
      >
        💡 提示
      </ToolButton>
      <ToolButton onClick={resetGame} disabled={!hasGame} title="重置">
        🔄 重置
      </ToolButton>
      <ToolButton onClick={onImportExport} title="导入/导出">
        📤 导入导出
      </ToolButton>
      <ToolButton onClick={onStats} title="统计">
        📊 统计
      </ToolButton>
      <ToolButton onClick={onSettings} title="设置">
        ⚙ 设置
      </ToolButton>
    </div>
  );
}
