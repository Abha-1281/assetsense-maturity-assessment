import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
} from 'recharts';
import { getMaturityLevel, getWeakestDimensions, getRadarData, scoreToPercent } from '../utils/scoring';
import { getRecommendation } from '../data/recommendations';
import { DIMENSIONS } from '../data/questions';
import { AlertTriangle, TrendingUp, CheckCircle, ChevronRight } from 'lucide-react';

function MaturityBadge({ level }) {
  return (
    <div style={{ ...styles.badge, background: level.bg, border: `2px solid ${level.color}` }}>
      <span style={{ ...styles.badgeLevel, color: level.color }}>Level {level.level}</span>
      <span style={{ ...styles.badgeName, color: level.color }}>{level.name}</span>
      <span style={styles.badgeTag}>{level.tagline}</span>
    </div>
  );
}

function ScoreBar({ dim, score }) {
  const pct = scoreToPercent(score);
  return (
    <div style={styles.scoreBarWrap}>
      <div style={styles.scoreBarHeader}>
        <span style={styles.scoreBarLabel}>{dim.label}</span>
        <span style={{ ...styles.scoreBarValue, color: dim.color }}>{score.toFixed(1)}</span>
      </div>
      <div style={styles.barTrack}>
        <div style={{ ...styles.barFill, width: `${pct}%`, background: dim.color }} />
      </div>
    </div>
  );
}

export default function ResultsPage({ scores, overall, companyName, industry, onReset }) {
  const maturity = getMaturityLevel(overall);
  const radarData = getRadarData(scores);
  const weakest = getWeakestDimensions(scores);

  const barData = DIMENSIONS.map((dim) => ({
    name: dim.label.split(' ')[0],
    score: scores[dim.id],
    color: dim.color,
  }));

  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={{ ...styles.hero, background: maturity.bg, border: `1.5px solid ${maturity.color}44` }}>
        <div style={styles.heroLeft}>
          <p style={styles.heroFor}>{companyName || 'Your Facility'} · {industry}</p>
          <h1 style={styles.heroTitle}>Maintenance Maturity Assessment</h1>
          <p style={{ ...styles.heroDesc, color: '#475569' }}>{maturity.description}</p>
          <div style={styles.heroScore}>
            <span style={{ ...styles.heroScoreNum, color: maturity.color }}>{overall.toFixed(1)}</span>
            <span style={styles.heroScoreDenom}>/5.0</span>
            <span style={{ ...styles.heroScorePct, color: maturity.color }}>({scoreToPercent(overall)}th percentile)</span>
          </div>
        </div>
        <MaturityBadge level={maturity} />
      </div>

      {/* Charts row */}
      <div style={styles.chartsRow}>
        {/* Radar */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Maturity Profile</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: '#475569' }} />
              <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 10, fill: '#94a3b8' }} tickCount={4} />
              <Radar name="Score" dataKey="score" stroke="#f97316" fill="#f97316" fillOpacity={0.25} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Score by Dimension</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis domain={[0, 5]} tick={{ fontSize: 10, fill: '#64748b' }} ticks={[1, 2, 3, 4, 5]} />
              <Tooltip
                formatter={(v) => [v.toFixed(1), 'Score']}
                contentStyle={{ borderRadius: '8px', fontSize: '13px' }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dimension score bars */}
      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Detailed Scores</h3>
        <div style={styles.scoreBarsWrap}>
          {DIMENSIONS.map((dim) => (
            <ScoreBar key={dim.id} dim={dim} score={scores[dim.id]} />
          ))}
        </div>
      </div>

      {/* Top 3 recommendations */}
      <div style={styles.card}>
        <div style={styles.recHeader}>
          <AlertTriangle size={18} color="#f97316" />
          <h3 style={styles.sectionTitle}>Priority Improvement Areas</h3>
        </div>
        <p style={styles.recSubtitle}>Based on your lowest-scoring dimensions — tackle these first for fastest ROI.</p>
        <div style={styles.recs}>
          {weakest.map(({ id, score, dim }, i) => {
            const rec = getRecommendation(id, score);
            return (
              <div key={id} style={{ ...styles.recCard, borderLeft: `4px solid ${dim.color}` }}>
                <div style={styles.recCardHeader}>
                  <span style={{ ...styles.recRank, background: dim.color + '22', color: dim.color }}>#{i + 1}</span>
                  <span style={styles.recDim}>{dim.label}</span>
                  <span style={{ ...styles.recScore, color: dim.color }}>Score: {score.toFixed(1)}/5</span>
                </div>
                <p style={styles.recTitle}>{rec.title}</p>
                <p style={styles.recAction}>{rec.action}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* What's next */}
      <div style={{ ...styles.card, background: '#0f172a' }}>
        <div style={styles.nextHeader}>
          <TrendingUp size={18} color="#f97316" />
          <h3 style={{ ...styles.sectionTitle, color: '#f1f5f9' }}>Your Path to {
            maturity.level < 4 ? DIMENSIONS[0] && ['Preventive', 'Predictive', 'Prescriptive'][maturity.level - 1] : 'Industry Leadership'
          }</h3>
        </div>
        <div style={styles.nextSteps}>
          {[
            { step: '1', label: 'Address top 3 priority areas above', sub: 'Biggest gaps = biggest ROI opportunity' },
            { step: '2', label: 'Pilot condition monitoring on 3 critical assets', sub: 'Start with highest production impact machines' },
            { step: '3', label: 'Measure baseline KPIs now', sub: 'MTBF, MTTR, % unplanned — track monthly improvement' },
            { step: '4', label: 'Reassess in 6 months', sub: 'Average facilities improve 0.8–1.2 maturity points per year' },
          ].map((s) => (
            <div key={s.step} style={styles.nextStep}>
              <span style={styles.nextStepNum}>{s.step}</span>
              <div>
                <p style={styles.nextStepLabel}>{s.label}</p>
                <p style={styles.nextStepSub}>{s.sub}</p>
              </div>
              <ChevronRight size={16} color="#475569" />
            </div>
          ))}
        </div>
      </div>

      <button style={styles.resetBtn} onClick={onReset}>
        ← Start New Assessment
      </button>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: '20px' },
  hero: { borderRadius: '14px', padding: '28px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px' },
  heroLeft: { flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' },
  heroFor: { fontSize: '12px', color: '#64748b', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' },
  heroTitle: { fontSize: '22px', fontWeight: '700', color: '#0f172a', margin: 0 },
  heroDesc: { fontSize: '14px', lineHeight: '1.6', margin: 0 },
  heroScore: { display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' },
  heroScoreNum: { fontSize: '48px', fontWeight: '800', lineHeight: 1 },
  heroScoreDenom: { fontSize: '20px', color: '#94a3b8' },
  heroScorePct: { fontSize: '14px', fontWeight: '600' },
  badge: { borderRadius: '14px', padding: '20px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', minWidth: '140px', flexShrink: 0 },
  badgeLevel: { fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' },
  badgeName: { fontSize: '22px', fontWeight: '800' },
  badgeTag: { fontSize: '11px', color: '#64748b', textAlign: 'center' },
  chartsRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  chartCard: { background: '#fff', borderRadius: '12px', padding: '20px', border: '1.5px solid #e2e8f0' },
  chartTitle: { fontSize: '14px', fontWeight: '600', color: '#0f172a', margin: '0 0 4px' },
  card: { background: '#fff', borderRadius: '12px', padding: '24px', border: '1.5px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' },
  sectionTitle: { fontSize: '15px', fontWeight: '600', color: '#0f172a', margin: 0 },
  scoreBarsWrap: { display: 'flex', flexDirection: 'column', gap: '14px' },
  scoreBarWrap: { display: 'flex', flexDirection: 'column', gap: '6px' },
  scoreBarHeader: { display: 'flex', justifyContent: 'space-between' },
  scoreBarLabel: { fontSize: '13px', color: '#475569', fontWeight: '500' },
  scoreBarValue: { fontSize: '13px', fontWeight: '700' },
  barTrack: { height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: '4px', transition: 'width 0.6s ease' },
  recHeader: { display: 'flex', alignItems: 'center', gap: '8px' },
  recSubtitle: { fontSize: '13px', color: '#64748b', margin: 0 },
  recs: { display: 'flex', flexDirection: 'column', gap: '12px' },
  recCard: { background: '#f8fafc', borderRadius: '10px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' },
  recCardHeader: { display: 'flex', alignItems: 'center', gap: '10px' },
  recRank: { fontSize: '11px', fontWeight: '700', padding: '2px 8px', borderRadius: '20px' },
  recDim: { fontSize: '13px', fontWeight: '600', color: '#0f172a', flex: 1 },
  recScore: { fontSize: '12px', fontWeight: '600' },
  recTitle: { fontSize: '14px', fontWeight: '600', color: '#0f172a', margin: 0 },
  recAction: { fontSize: '13px', color: '#475569', lineHeight: '1.6', margin: 0 },
  nextHeader: { display: 'flex', alignItems: 'center', gap: '8px' },
  nextSteps: { display: 'flex', flexDirection: 'column', gap: '2px' },
  nextStep: { display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 0', borderBottom: '1px solid #1e293b' },
  nextStepNum: { width: '28px', height: '28px', borderRadius: '50%', background: '#f97316', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700', flexShrink: 0 },
  nextStepLabel: { fontSize: '14px', fontWeight: '500', color: '#f1f5f9', margin: 0 },
  nextStepSub: { fontSize: '12px', color: '#64748b', margin: 0 },
  resetBtn: { padding: '12px', borderRadius: '10px', border: '1.5px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontSize: '14px', color: '#64748b', fontWeight: '500', alignSelf: 'flex-start' },
};
