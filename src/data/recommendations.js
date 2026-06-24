export const RECOMMENDATIONS = {
  strategy: {
    low: {
      title: 'Define a Maintenance Strategy',
      action:
        'Start by classifying your assets by criticality (critical / major / general). Assign maintenance approaches to each tier. Even a simple 2-page document shared with your team will reduce reactive chaos by 40–60%.',
    },
    mid: {
      title: 'Shift from Time-Based to Condition-Based',
      action:
        'Your strategy exists but it\'s calendar-driven. Pilot condition monitoring on your 3 most critical assets. Use real health data to replace arbitrary time intervals — you\'ll cut unnecessary maintenance costs while catching real failures earlier.',
    },
    high: {
      title: 'Integrate Strategy with Live Asset Intelligence',
      action:
        'Connect your maintenance strategy to real-time asset health scores. Automated work order generation triggered by condition thresholds — not schedules — is the next maturity step. Consider linking to production KPIs.',
    },
  },
  data: {
    low: {
      title: 'Start Collecting Machine Data',
      action:
        'You can\'t improve what you don\'t measure. Start with vibration and temperature sensors on your highest-criticality assets. Even basic threshold alerting gives you a 10× advantage over pure reactive maintenance.',
    },
    mid: {
      title: 'Move from Alerts to Trend Analysis',
      action:
        'You have data but you\'re only reacting to threshold breaches. Configure trending dashboards to show gradual degradation patterns — bearing wear, imbalance, and thermal drift show up weeks before failure in the trend data.',
    },
    high: {
      title: 'Apply Machine Learning to Failure Prediction',
      action:
        'With 3+ years of historical data, you\'re ready for ML-based failure prediction. Models trained on your specific machine types and failure histories can predict failure days or weeks ahead with actionable confidence scores.',
    },
  },
  technology: {
    low: {
      title: 'Digitize Before You Automate',
      action:
        'Paper logs and spreadsheets are your biggest bottleneck. Implement a basic CMMS first — even a low-cost system like UpKeep or Limble — to digitize work orders, asset records, and maintenance history. This is the foundation everything else builds on.',
    },
    mid: {
      title: 'Connect Your CMMS to Sensor Data',
      action:
        'Your CMMS and sensor systems are siloed. Integrate them so sensor alerts automatically generate work orders, and work order completions feed back into asset health records. This eliminates manual handoffs and speeds response time.',
    },
    high: {
      title: 'Expand IoT Coverage to Full Asset Population',
      action:
        'You have good technology for critical assets but coverage gaps remain. Wireless vibration sensors on secondary assets are now cost-effective at under $50/month per asset. Full coverage transforms your facility into a fully observable system.',
    },
  },
  people: {
    low: {
      title: 'Build a Maintenance Skills Foundation',
      action:
        'Invest in basic vibration analysis and condition monitoring training for 2–3 senior technicians. Certified reliability professionals (CRL, CMRT) on staff immediately elevate the credibility and capability of your maintenance program.',
    },
    mid: {
      title: 'Create a Reliability Engineer Role',
      action:
        'Your team knows how to fix things but not yet how to prevent them systematically. A dedicated reliability engineer — even part-time — to own RCA, trending analysis, and maintenance strategy will accelerate your maturity faster than any technology investment.',
    },
    high: {
      title: 'Build a Continuous Learning Culture',
      action:
        'Your team is skilled but learning happens in silos. Institute monthly knowledge-sharing sessions where technicians present failure case studies. Connect your team to industry communities (SMRP, IMC) for external benchmarking.',
    },
  },
  process: {
    low: {
      title: 'Standardize Your Most Critical Procedures',
      action:
        'Start with your top 10 most critical assets. Create simple one-page digital SOPs for each. Standardized procedures reduce repair time by 25–40% and catch errors before they create secondary damage.',
    },
    mid: {
      title: 'Implement Root Cause Analysis for All Failures',
      action:
        'You fix failures but the same ones keep coming back. A 5-Why RCA template — even simple — completed within 24 hours of every unplanned failure will surface systemic patterns within 3–6 months and eliminate repeat failures.',
    },
    high: {
      title: 'Connect Processes to Predictive Workflows',
      action:
        'Your processes are mature but still reactive to alerts. Build predictive work order workflows: sensor anomaly detected → RCA template pre-filled with machine history → spare part availability checked → technician assigned with procedure. Zero manual coordination.',
    },
  },
};

export function getRecommendation(dimensionId, score) {
  const recs = RECOMMENDATIONS[dimensionId];
  if (score <= 2.5) return recs.low;
  if (score <= 3.5) return recs.mid;
  return recs.high;
}
