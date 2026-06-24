export default function QuestionCard({ question, value, onChange, index, total }) {
  return (
    <div style={styles.card}>
      <div style={styles.qMeta}>
        <span style={styles.qNum}>Question {index + 1} of {total}</span>
      </div>
      <p style={styles.qText}>{question.text}</p>
      <div style={styles.options}>
        {question.options.map((opt) => (
          <label
            key={opt.score}
            style={{
              ...styles.option,
              ...(value === opt.score ? styles.optionSelected : {}),
            }}
          >
            <input
              type="radio"
              name={question.id}
              value={opt.score}
              checked={value === opt.score}
              onChange={() => onChange(question.id, opt.score)}
              style={{ display: 'none' }}
            />
            <span style={{
              ...styles.dot,
              ...(value === opt.score ? styles.dotSelected : {}),
            }}>
              {value === opt.score ? '✓' : opt.score}
            </span>
            <span style={styles.optionText}>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: '14px',
    padding: '28px 32px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  qMeta: { display: 'flex', alignItems: 'center', gap: '10px' },
  qNum: { fontSize: '12px', color: '#94a3b8', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' },
  qText: { fontSize: '16px', fontWeight: '600', color: '#0f172a', lineHeight: '1.5' },
  options: { display: 'flex', flexDirection: 'column', gap: '10px' },
  option: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1.5px solid #e2e8f0',
    cursor: 'pointer',
    transition: 'all 0.15s',
    background: '#fff',
  },
  optionSelected: {
    border: '1.5px solid #f97316',
    background: '#fff7ed',
  },
  dot: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: '2px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: '700',
    color: '#94a3b8',
    flexShrink: 0,
    marginTop: '1px',
    transition: 'all 0.15s',
  },
  dotSelected: {
    background: '#f97316',
    border: '2px solid #f97316',
    color: '#fff',
  },
  optionText: { fontSize: '14px', color: '#1e293b', lineHeight: '1.5' },
};
