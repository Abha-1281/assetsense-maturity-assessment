import { useState } from 'react';
import { DIMENSIONS } from './data/questions';
import { computeScores } from './utils/scoring';
import QuestionCard from './components/QuestionCard';
import DimensionNav from './components/DimensionNav';
import ResultsPage from './components/ResultsPage';

const INDUSTRIES = [
  'Manufacturing', 'Automotive', 'Food & Beverage',
  'Oil & Gas', 'Pharmaceutical', 'Mining', 'Utilities',
];

export default function App() {
  const [stage, setStage] = useState('intro'); // intro | questions | results
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('Manufacturing');
  const [dimIndex, setDimIndex] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completedDims, setCompletedDims] = useState([]);
  const [finalScores, setFinalScores] = useState(null);

  const currentDim = DIMENSIONS[dimIndex];
  const currentQ = currentDim?.questions[qIndex];
  const currentAnswer = answers[currentQ?.id];
  const totalQuestions = DIMENSIONS.reduce((s, d) => s + d.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const dimScores = computeScores(answers).dimensionScores;

  function handleAnswer(id, score) {
    setAnswers((prev) => ({ ...prev, [id]: score }));
  }

  function handleNext() {
    if (!currentAnswer) return;

    const isLastQInDim = qIndex === currentDim.questions.length - 1;
    const isLastDim = dimIndex === DIMENSIONS.length - 1;

    if (isLastQInDim && isLastDim) {
      const { dimensionScores, overall } = computeScores({ ...answers });
      setFinalScores({ dimensionScores, overall });
      setCompletedDims((prev) => [...prev, currentDim.id]);
      setStage('results');
    } else if (isLastQInDim) {
      setCompletedDims((prev) => [...prev, currentDim.id]);
      setDimIndex((d) => d + 1);
      setQIndex(0);
    } else {
      setQIndex((q) => q + 1);
    }
  }

  function handleBack() {
    if (qIndex > 0) {
      setQIndex((q) => q - 1);
    } else if (dimIndex > 0) {
      const prevDim = DIMENSIONS[dimIndex - 1];
      setCompletedDims((prev) => prev.filter((id) => id !== prevDim.id));
      setDimIndex((d) => d - 1);
      setQIndex(DIMENSIONS[dimIndex - 1].questions.length - 1);
    } else {
      setStage('intro');
    }
  }

  function handleReset() {
    setStage('intro');
    setCompanyName('');
    setIndustry('Manufacturing');
    setDimIndex(0);
    setQIndex(0);
    setAnswers({});
    setCompletedDims([]);
    setFinalScores(null);
  }

  // ── Intro screen ──
  if (stage === 'intro') {
    return (
      <div style={styles.page}>
        <Header />
        <main style={styles.mainCentered}>
          <div style={styles.introCard}>
            <div style={styles.introBadge}>Free Assessment · 20 Questions · ~8 Minutes</div>
            <h1 style={styles.introTitle}>Maintenance Maturity Assessment</h1>
            <p style={styles.introDesc}>
              Discover where your facility stands across 5 dimensions of maintenance excellence — Strategy, Data, Technology, People, and Processes. Get a scored maturity profile, radar chart, and prioritized improvement roadmap.
            </p>
            <div style={styles.dimPills}>
              {DIMENSIONS.map((d) => (
                <span key={d.id} style={{ ...styles.pill, background: d.color + '18', color: d.color, border: `1px solid ${d.color}33` }}>
                  {d.label}
                </span>
              ))}
            </div>
            <div style={styles.introFields}>
              <div style={styles.field}>
                <label style={styles.fieldLabel}>Facility / Company Name</label>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="e.g. Bosch Manufacturing — São Paulo"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
              <div style={styles.field}>
                <label style={styles.fieldLabel}>Industry</label>
                <select style={styles.input} value={industry} onChange={(e) => setIndustry(e.target.value)}>
                  {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
            </div>
            <button style={styles.startBtn} onClick={() => setStage('questions')}>
              Start Assessment →
            </button>
            <p style={styles.introNote}>No account required. Results available immediately.</p>
          </div>
        </main>
      </div>
    );
  }

  // ── Results screen ──
  if (stage === 'results' && finalScores) {
    return (
      <div style={styles.page}>
        <Header />
        <main style={styles.main}>
          <ResultsPage
            scores={finalScores.dimensionScores}
            overall={finalScores.overall}
            companyName={companyName}
            industry={industry}
            onReset={handleReset}
          />
        </main>
      </div>
    );
  }

  // ── Questions screen ──
  const qGlobal = DIMENSIONS.slice(0, dimIndex).reduce((s, d) => s + d.questions.length, 0) + qIndex;

  return (
    <div style={styles.page}>
      <Header />
      <main style={styles.mainSplit}>
        {/* Left sidebar */}
        <aside style={styles.sidebar}>
          <div style={styles.sidebarCard}>
            <p style={styles.sidebarTitle}>Assessment Progress</p>
            <div style={styles.progressTrack}>
              <div style={{ ...styles.progressFill, width: `${progressPct}%` }} />
            </div>
            <p style={styles.progressLabel}>{answeredCount} of {totalQuestions} questions answered</p>
            <div style={{ marginTop: '20px' }}>
              <DimensionNav
                currentDim={currentDim.id}
                completedDims={completedDims}
                scores={dimScores}
              />
            </div>
          </div>
          <div style={styles.tipCard}>
            <p style={styles.tipTitle}>About this section</p>
            <p style={styles.tipDesc}>{currentDim.description}</p>
          </div>
        </aside>

        {/* Main content */}
        <div style={styles.content}>
          <div style={styles.dimHeader}>
            <span style={{ ...styles.dimChip, background: currentDim.color + '18', color: currentDim.color }}>
              {currentDim.label}
            </span>
            <span style={styles.dimProgress}>
              Question {qIndex + 1} of {currentDim.questions.length}
            </span>
          </div>

          <QuestionCard
            question={currentQ}
            value={currentAnswer}
            onChange={handleAnswer}
            index={qGlobal}
            total={totalQuestions}
          />

          <div style={styles.navRow}>
            <button style={styles.backBtn} onClick={handleBack}>← Back</button>
            <button
              style={{ ...styles.nextBtn, opacity: currentAnswer ? 1 : 0.4, cursor: currentAnswer ? 'pointer' : 'not-allowed' }}
              onClick={handleNext}
              disabled={!currentAnswer}
            >
              {dimIndex === DIMENSIONS.length - 1 && qIndex === currentDim.questions.length - 1
                ? 'View Results →'
                : 'Next →'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.headerInner}>
        <div style={styles.logo}>
          <span style={styles.logoText}>AssetSense</span>
          <span style={styles.logoSub}>Maturity Assessment</span>
        </div>
        <span style={styles.headerTag}>Industrial IoT · Predictive Maintenance</span>
      </div>
    </header>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#f0f4f8', display: 'flex', flexDirection: 'column' },
  header: { background: '#0f172a', borderBottom: '1px solid #1e293b' },
  headerInner: { maxWidth: '1100px', margin: '0 auto', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo: { display: 'flex', flexDirection: 'column', gap: '1px' },
  logoText: { fontSize: '17px', fontWeight: '800', color: '#f97316', letterSpacing: '1px' },
  logoSub: { fontSize: '11px', color: '#475569' },
  headerTag: { fontSize: '11px', color: '#f97316', border: '1px solid #f9731640', padding: '4px 10px', borderRadius: '20px', background: '#f9731610' },

  mainCentered: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' },
  introCard: { background: '#fff', borderRadius: '18px', padding: '44px', maxWidth: '560px', width: '100%', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '20px' },
  introBadge: { fontSize: '11px', color: '#f97316', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' },
  introTitle: { fontSize: '26px', fontWeight: '700', color: '#0f172a', margin: 0, lineHeight: '1.2' },
  introDesc: { fontSize: '14px', color: '#475569', lineHeight: '1.7', margin: 0 },
  dimPills: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  pill: { fontSize: '11px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px' },
  introFields: { display: 'flex', flexDirection: 'column', gap: '14px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  fieldLabel: { fontSize: '13px', fontWeight: '500', color: '#374151' },
  input: { padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontSize: '14px', color: '#1a202c', background: '#fff', outline: 'none' },
  startBtn: { padding: '14px', borderRadius: '10px', border: 'none', background: '#f97316', color: '#fff', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
  introNote: { fontSize: '12px', color: '#94a3b8', textAlign: 'center', margin: 0 },

  mainSplit: { flex: 1, maxWidth: '1100px', width: '100%', margin: '0 auto', padding: '28px 24px', display: 'grid', gridTemplateColumns: '260px 1fr', gap: '24px', alignItems: 'start' },
  sidebar: { display: 'flex', flexDirection: 'column', gap: '14px', position: 'sticky', top: '24px' },
  sidebarCard: { background: '#fff', borderRadius: '12px', padding: '20px', border: '1.5px solid #e2e8f0' },
  sidebarTitle: { fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 10px' },
  progressTrack: { height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' },
  progressFill: { height: '100%', background: '#f97316', borderRadius: '3px', transition: 'width 0.4s ease' },
  progressLabel: { fontSize: '12px', color: '#94a3b8', margin: '6px 0 0' },
  tipCard: { background: '#fff7ed', borderRadius: '12px', padding: '16px', border: '1px solid #fed7aa' },
  tipTitle: { fontSize: '12px', fontWeight: '600', color: '#c2410c', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  tipDesc: { fontSize: '13px', color: '#7c2d12', lineHeight: '1.5', margin: 0 },

  content: { display: 'flex', flexDirection: 'column', gap: '20px' },
  dimHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  dimChip: { fontSize: '12px', fontWeight: '700', padding: '5px 12px', borderRadius: '20px' },
  dimProgress: { fontSize: '12px', color: '#94a3b8' },
  navRow: { display: 'flex', justifyContent: 'space-between', gap: '12px' },
  backBtn: { padding: '11px 20px', borderRadius: '8px', border: '1.5px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontSize: '14px', color: '#64748b', fontWeight: '500' },
  nextBtn: { padding: '11px 28px', borderRadius: '8px', border: 'none', background: '#f97316', color: '#fff', fontSize: '14px', fontWeight: '600', transition: 'opacity 0.2s' },

  main: { flex: 1, maxWidth: '1100px', width: '100%', margin: '0 auto', padding: '28px 24px' },
};
