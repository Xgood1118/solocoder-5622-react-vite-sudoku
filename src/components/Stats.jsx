import { useHistoryStore } from '../stores/historyStore.js';
import { useSettingsStore } from '../stores/settingsStore.js';
import { getTheme } from '../lib/themes.js';
import { formatTime, getDifficultyLabel } from '../utils/index.js';

export default function Stats({ onClose }) {
  const stats = useHistoryStore(state => state.stats);
  const records = useHistoryStore(state => state.records);
  const clearHistory = useHistoryStore(state => state.clearHistory);
  
  const themeName = useSettingsStore(state => state.theme);
  const theme = getTheme(themeName);
  
  const difficultyList = ['easy', 'medium', 'hard', 'expert'];
  
  return (
    <div
      className="stats-overlay"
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
        className="stats-panel"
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>统计数据</h3>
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
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: theme.colors.background, borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: theme.colors.primary }}>{stats.totalGames}</div>
            <div style={{ fontSize: '0.9rem', color: theme.colors.textSecondary }}>总局数</div>
          </div>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: theme.colors.background, borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: theme.colors.primary }}>{stats.totalCompleted}</div>
            <div style={{ fontSize: '0.9rem', color: theme.colors.textSecondary }}>完成数</div>
          </div>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: theme.colors.background, borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: theme.colors.primary }}>{stats.currentStreak}</div>
            <div style={{ fontSize: '0.9rem', color: theme.colors.textSecondary }}>当前连胜</div>
          </div>
          <div style={{ textAlign: 'center', padding: '12px', backgroundColor: theme.colors.background, borderRadius: '8px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: theme.colors.primary }}>{stats.longestStreak}</div>
            <div style={{ fontSize: '0.9rem', color: theme.colors.textSecondary }}>最长连胜</div>
          </div>
        </div>
        
        <h4 style={{ margin: '0 0 12px 0' }}>各难度统计</h4>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          {difficultyList.map(diff => {
            const games = stats.gamesByDifficulty[diff] || 0;
            const completed = stats.completedByDifficulty[diff] || 0;
            const avgTime = stats.averageTime[diff] || 0;
            const bestTime = stats.bestTime[diff] || 0;
            const winRate = stats.winRate[diff] || 0;
            
            return (
              <div
                key={diff}
                style={{
                  padding: '12px',
                  backgroundColor: theme.colors.background,
                  borderRadius: '8px'
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: '8px' }}>
                  {getDifficultyLabel(diff)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: theme.colors.textSecondary }}>
                  <span>胜率: {winRate}%</span>
                  <span>游戏: {games}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: theme.colors.textSecondary }}>
                  <span>平均: {avgTime > 0 ? formatTime(avgTime) : '--'}</span>
                  <span>最快: {bestTime > 0 ? formatTime(bestTime) : '--'}</span>
                </div>
              </div>
            );
          })}
        </div>
        
        {records.length > 0 && (
          <>
            <h4 style={{ margin: '0 0 12px 0' }}>最近记录</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
              {records.slice(0, 5).map(record => (
                <div
                  key={record.id}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: theme.colors.background,
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{getDifficultyLabel(record.difficulty)}</span>
                  <span style={{ color: record.completed ? theme.colors.primary : '#e74c3c' }}>
                    {record.completed ? formatTime(record.time) : '未完成'}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
        
        {records.length > 0 && (
          <button
            onClick={() => {
              if (confirm('确定要清除所有历史记录吗？')) {
                clearHistory();
              }
            }}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '20px',
              backgroundColor: 'transparent',
              color: '#e74c3c',
              border: `1px solid #e74c3c`,
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            清除历史记录
          </button>
        )}
      </div>
    </div>
  );
}
