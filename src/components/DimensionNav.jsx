import { Target, BarChart2, Cpu, Users, GitBranch } from 'lucide-react';
import { DIMENSIONS } from '../data/questions';

const ICON_MAP = { Target, BarChart2, Cpu, Users, GitBranch };

export default function DimensionNav({ currentDim, completedDims, scores }) {
  return (
    <div style={styles.nav}>
      {DIMENSIONS.map((dim, i) => {
        const Icon = ICON_MAP[dim.icon];
        const isActive = dim.id === currentDim;
        const isDone = completedDims.includes(dim.id);
        const score = scores[dim.id];

        return (
          <div key={dim.id} style={styles.step}>
            <div style={{
              ...styles.iconWrap,
              background: isActive ? dim.color : isDone ? dim.color + '22' : '#f1f5f9',
              border: isActive ? `2px solid ${dim.color}` : isDone ? `2px solid ${dim.color}44` : '2px solid #e2e8f0',
            }}>
              <Icon size={16} color={isActive ? '#fff' : isDone ? dim.color : '#94a3b8'} />
            </div>
            <div style={styles.stepMeta}>
              <span style={{ ...styles.stepLabel, color: isActive ? '#0f172a' : isDone ? '#475569' : '#94a3b8' }}>
                {dim.label}
              </span>
              {isDone && score !== undefined && (
                <span style={{ ...styles.stepScore, color: dim.color }}>{score.toFixed(1)} / 5</span>
              )}
            </div>
            {i < DIMENSIONS.length - 1 && (
              <div style={{ ...styles.connector, background: isDone ? dim.color + '44' : '#e2e8f0' }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  nav: { display: 'flex', flexDirection: 'column', gap: '0' },
  step: { display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', paddingBottom: '4px' },
  iconWrap: {
    width: '36px', height: '36px', borderRadius: '10px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    transition: 'all 0.2s',
  },
  stepMeta: { display: 'flex', flexDirection: 'column', gap: '1px', flex: 1 },
  stepLabel: { fontSize: '13px', fontWeight: '500', transition: 'color 0.2s' },
  stepScore: { fontSize: '11px', fontWeight: '700' },
  connector: { position: 'absolute', left: '17px', top: '40px', width: '2px', height: '20px', transition: 'background 0.2s' },
};
