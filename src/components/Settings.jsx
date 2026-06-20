import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme, themes } from '../lib/themes.js';

export default function Settings({ onClose }) {
  const themeName = useSettingsStore(state => state.theme);
  const fontSize = useSettingsStore(state => state.fontSize);
  const borderThickness = useSettingsStore(state => state.borderThickness);
  const bigNumbers = useSettingsStore(state => state.bigNumbers);
  const autoNotes = useSettingsStore(state => state.autoNotes);
  const highlightSameNumber = useSettingsStore(state => state.highlightSameNumber);
  const highlightRowColBox = useSettingsStore(state => state.highlightRowColBox);
  const errorLimit = useSettingsStore(state => state.errorLimit);
  const hintsPerGame = useSettingsStore(state => state.hintsPerGame);
  const showTimer = useSettingsStore(state => state.showTimer);
  
  const setTheme = useSettingsStore(state => state.setTheme);
  const setFontSize = useSettingsStore(state => state.setFontSize);
  const setBorderThickness = useSettingsStore(state => state.setBorderThickness);
  const setBigNumbers = useSettingsStore(state => state.setBigNumbers);
  const setAutoNotes = useSettingsStore(state => state.setAutoNotes);
  const setHighlightSameNumber = useSettingsStore(state => state.setHighlightSameNumber);
  const setHighlightRowColBox = useSettingsStore(state => state.setHighlightRowColBox);
  const setErrorLimit = useSettingsStore(state => state.setErrorLimit);
  const setHintsPerGame = useSettingsStore(state => state.setHintsPerGame);
  const setShowTimer = useSettingsStore(state => state.setShowTimer);
  const resetSettings = useSettingsStore(state => state.resetSettings);
  
  const theme = getTheme(themeName);
  
  const SettingItem = ({ label, children }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: `1px solid ${theme.colors.border}` }}>
      <span style={{ color: theme.colors.text }}>{label}</span>
      {children}
    </div>
  );
  
  const Select = ({ value, options, onChange }) => (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: '6px 10px',
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '6px',
        cursor: 'pointer'
      }}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
  
  const Toggle = ({ value, onChange }) => (
    <button
      onClick={() => onChange(!value)}
      style={{
        width: '50px',
        height: '28px',
        borderRadius: '14px',
        backgroundColor: value ? theme.colors.primary : theme.colors.border,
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
          left: value ? '24px' : '2px',
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          backgroundColor: '#fff',
          transition: 'left 0.2s ease'
        }}
      />
    </button>
  );
  
  return (
    <div
      className="settings-overlay"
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
        className="settings-panel"
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: '16px',
          padding: '24px',
          width: '90%',
          maxWidth: '400px',
          maxHeight: '80vh',
          overflowY: 'auto',
          color: theme.colors.text,
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h3 style={{ margin: 0 }}>设置</h3>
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
        
        <SettingItem label="主题">
          <Select
            value={themeName}
            options={Object.entries(themes).map(([key, val]) => ({ value: key, label: val.name }))}
            onChange={setTheme}
          />
        </SettingItem>
        
        <SettingItem label="字体大小">
          <Select
            value={fontSize}
            options={[
              { value: 'small', label: '小' },
              { value: 'medium', label: '中' },
              { value: 'large', label: '大' }
            ]}
            onChange={setFontSize}
          />
        </SettingItem>
        
        <SettingItem label="边框粗细">
          <Select
            value={borderThickness}
            options={[
              { value: 'thin', label: '细' },
              { value: 'medium', label: '中' },
              { value: 'thick', label: '粗' }
            ]}
            onChange={setBorderThickness}
          />
        </SettingItem>
        
        <SettingItem label="大数字模式">
          <Toggle value={bigNumbers} onChange={setBigNumbers} />
        </SettingItem>
        
        <SettingItem label="自动候选数">
          <Toggle value={autoNotes} onChange={setAutoNotes} />
        </SettingItem>
        
        <SettingItem label="高亮相同数字">
          <Toggle value={highlightSameNumber} onChange={setHighlightSameNumber} />
        </SettingItem>
        
        <SettingItem label="高亮行/列/宫">
          <Toggle value={highlightRowColBox} onChange={setHighlightRowColBox} />
        </SettingItem>
        
        <SettingItem label="显示计时器">
          <Toggle value={showTimer} onChange={setShowTimer} />
        </SettingItem>
        
        <SettingItem label="错误次数限制">
          <Select
            value={errorLimit.toString()}
            options={[
              { value: '0', label: '无限' },
              { value: '3', label: '3次' },
              { value: '5', label: '5次' },
              { value: '10', label: '10次' }
            ]}
            onChange={(v) => setErrorLimit(parseInt(v, 10))}
          />
        </SettingItem>
        
        <SettingItem label="提示次数">
          <Select
            value={hintsPerGame.toString()}
            options={[
              { value: '0', label: '无' },
              { value: '3', label: '3次' },
              { value: '5', label: '5次' },
              { value: '10', label: '10次' },
              { value: '99', label: '无限' }
            ]}
            onChange={(v) => setHintsPerGame(parseInt(v, 10))}
          />
        </SettingItem>
        
        <button
          onClick={resetSettings}
          style={{
            width: '100%',
            padding: '10px',
            marginTop: '20px',
            backgroundColor: theme.colors.background,
            color: theme.colors.textSecondary,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          恢复默认设置
        </button>
      </div>
    </div>
  );
}
