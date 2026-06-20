import { useState } from 'react';
import { useGameStore } from '../stores/gameStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';

export default function ImportExport({ onClose }) {
  const exportPuzzle = useGameStore(state => state.exportPuzzle);
  const importPuzzle = useGameStore(state => state.importPuzzle);
  const hasActiveGame = useGameStore(state => state.hasActiveGame);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  const [importText, setImportText] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  
  const puzzleString = hasActiveGame() ? exportPuzzle() : '';
  
  const handleCopy = () => {
    if (puzzleString) {
      navigator.clipboard.writeText(puzzleString);
      showMessage('已复制到剪贴板', 'success');
    }
  };
  
  const handleShare = () => {
    if (puzzleString) {
      const url = `${window.location.origin}${window.location.pathname}#${puzzleString}`;
      navigator.clipboard.writeText(url);
      showMessage('分享链接已复制', 'success');
    }
  };
  
  const handleImport = () => {
    const trimmed = importText.trim();
    if (trimmed.length !== 81 || !/^\d{81}$/.test(trimmed)) {
      showMessage('请输入有效的 81 位数字字符串', 'error');
      return;
    }
    
    const success = importPuzzle(trimmed);
    if (success) {
      showMessage('导入成功！', 'success');
      setTimeout(() => onClose && onClose(), 1000);
    } else {
      showMessage('导入失败，请检查数独是否有效', 'error');
    }
  };
  
  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), 3000);
  };
  
  return (
    <div
      className="import-export-overlay"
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
        className="import-export-panel"
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: '16px',
          padding: '24px',
          width: '90%',
          maxWidth: '400px',
          color: theme.colors.text,
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>导入/导出</h3>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: theme.colors.textSecondary
            }}
          >
            ×
          </button>
        </div>
        
        {message && (
          <div
            style={{
              padding: '10px',
              borderRadius: '6px',
              marginBottom: '16px',
              backgroundColor: messageType === 'success' ? '#e8f5e9' : '#ffebee',
              color: messageType === 'success' ? '#2e7d32' : '#c62828',
              fontSize: '0.9rem'
            }}
          >
            {message}
          </div>
        )}
        
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ margin: '0 0 8px 0' }}>导出题目</h4>
          <div
            style={{
              padding: '10px',
              backgroundColor: theme.colors.background,
              borderRadius: '6px',
              fontFamily: 'monospace',
              fontSize: '0.9rem',
              wordBreak: 'break-all',
              minHeight: '40px',
              marginBottom: '10px',
              color: puzzleString ? theme.colors.text : theme.colors.textSecondary
            }}
          >
            {puzzleString || '暂无游戏'}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleCopy}
              disabled={!puzzleString}
              style={{
                flex: 1,
                padding: '10px',
                backgroundColor: puzzleString ? theme.colors.primary : theme.colors.border,
                color: puzzleString ? theme.colors.buttonText : theme.colors.textSecondary,
                border: 'none',
                borderRadius: '6px',
                cursor: puzzleString ? 'pointer' : 'not-allowed',
                fontSize: '0.9rem'
              }}
            >
              复制
            </button>
            <button
              onClick={handleShare}
              disabled={!puzzleString}
              style={{
                flex: 1,
                padding: '10px',
                backgroundColor: puzzleString ? theme.colors.primary : theme.colors.border,
                color: puzzleString ? theme.colors.buttonText : theme.colors.textSecondary,
                border: 'none',
                borderRadius: '6px',
                cursor: puzzleString ? 'pointer' : 'not-allowed',
                fontSize: '0.9rem'
              }}
            >
              分享链接
            </button>
          </div>
        </div>
        
        <div>
          <h4 style={{ margin: '0 0 8px 0' }}>导入题目</h4>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="输入 81 位数字字符串（0 表示空）"
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: '6px',
              fontFamily: 'monospace',
              fontSize: '0.9rem',
              minHeight: '60px',
              resize: 'vertical',
              boxSizing: 'border-box'
            }}
          />
          <button
            onClick={handleImport}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '10px',
              backgroundColor: theme.colors.primary,
              color: theme.colors.buttonText,
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            导入
          </button>
        </div>
      </div>
    </div>
  );
}
