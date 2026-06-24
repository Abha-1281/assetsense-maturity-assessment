export const DIMENSIONS = [
  {
    id: 'strategy',
    label: 'Maintenance Strategy',
    icon: 'Target',
    color: '#f97316',
    description: 'How you plan and prioritize maintenance across your facility',
    questions: [
      {
        id: 'q1',
        text: 'How do you typically respond to machine failures?',
        options: [
          { score: 1, label: 'We fix it after it breaks — no planning' },
          { score: 2, label: 'We have some scheduled maintenance but mostly react' },
          { score: 3, label: 'We follow a preventive maintenance schedule' },
          { score: 4, label: 'We use sensor data to predict and prevent failures' },
          { score: 5, label: 'AI-driven recommendations guide all maintenance decisions' },
        ],
      },
      {
        id: 'q2',
        text: 'What percentage of your maintenance is unplanned (reactive)?',
        options: [
          { score: 1, label: 'More than 70% is unplanned' },
          { score: 2, label: '50–70% is unplanned' },
          { score: 3, label: '30–50% is unplanned' },
          { score: 4, label: 'Less than 30% is unplanned' },
          { score: 5, label: 'Less than 10% — almost all maintenance is planned' },
        ],
      },
      {
        id: 'q3',
        text: 'How do you prioritize which assets to maintain first?',
        options: [
          { score: 1, label: 'Whoever complains loudest gets attention first' },
          { score: 2, label: 'Based on age or general experience' },
          { score: 3, label: 'Criticality ranking for production impact' },
          { score: 4, label: 'Real-time health scores from sensor monitoring' },
          { score: 5, label: 'Dynamic risk-based prioritization using live data and failure models' },
        ],
      },
      {
        id: 'q4',
        text: 'Do you have a documented maintenance strategy shared across teams?',
        options: [
          { score: 1, label: 'No formal documentation exists' },
          { score: 2, label: 'Some informal documentation, not consistently followed' },
          { score: 3, label: 'Documented strategy exists and is mostly followed' },
          { score: 4, label: 'Documented, regularly reviewed, and actively enforced' },
          { score: 5, label: 'Living strategy with KPIs, reviewed monthly with leadership' },
        ],
      },
    ],
  },
  {
    id: 'data',
    label: 'Data & Analytics',
    icon: 'BarChart2',
    color: '#3b82f6',
    description: 'How you collect, store and use machine data to make decisions',
    questions: [
      {
        id: 'q5',
        text: 'How do you collect machine performance data today?',
        options: [
          { score: 1, label: 'We don\'t — decisions are based on operator experience' },
          { score: 2, label: 'Manual readings logged on paper or spreadsheets' },
          { score: 3, label: 'Some digital logging, not real-time' },
          { score: 4, label: 'Real-time sensor data collected for key assets' },
          { score: 5, label: 'Continuous real-time data from all critical assets with automated analysis' },
        ],
      },
      {
        id: 'q6',
        text: 'How do you use data to detect potential failures?',
        options: [
          { score: 1, label: 'We don\'t — we find out when it breaks' },
          { score: 2, label: 'Operators notice unusual sounds or heat manually' },
          { score: 3, label: 'Periodic inspections flag issues before failure' },
          { score: 4, label: 'Threshold alerts trigger when readings exceed limits' },
          { score: 5, label: 'ML models detect anomalies and predict failure weeks in advance' },
        ],
      },
      {
        id: 'q7',
        text: 'How do you measure the effectiveness of your maintenance program?',
        options: [
          { score: 1, label: 'We don\'t track maintenance effectiveness' },
          { score: 2, label: 'We count how many failures occurred' },
          { score: 3, label: 'We track uptime and basic downtime metrics' },
          { score: 4, label: 'We measure OEE, MTBF, MTTR regularly' },
          { score: 5, label: 'Full KPI dashboard: OEE, cost-per-repair, failure trends, benchmark vs industry' },
        ],
      },
      {
        id: 'q8',
        text: 'How long is your historical maintenance and performance data retained?',
        options: [
          { score: 1, label: 'No historical data is stored' },
          { score: 2, label: 'Less than 6 months in spreadsheets' },
          { score: 3, label: '1–2 years in a CMMS or basic database' },
          { score: 4, label: '3–5 years with structured analysis capability' },
          { score: 5, label: '5+ years with trend analysis and failure prediction models trained on it' },
        ],
      },
    ],
  },
  {
    id: 'technology',
    label: 'Technology & Tools',
    icon: 'Cpu',
    color: '#8b5cf6',
    description: 'The systems, sensors and platforms supporting your maintenance operations',
    questions: [
      {
        id: 'q9',
        text: 'What maintenance management system do you currently use?',
        options: [
          { score: 1, label: 'Paper logs and whiteboards' },
          { score: 2, label: 'Spreadsheets (Excel/Google Sheets)' },
          { score: 3, label: 'Basic CMMS (SAP PM, Maximo, or similar)' },
          { score: 4, label: 'CMMS integrated with sensor data and work order automation' },
          { score: 5, label: 'Connected APM platform with predictive analytics and ERP integration' },
        ],
      },
      {
        id: 'q10',
        text: 'Do you have IoT sensors deployed on your critical assets?',
        options: [
          { score: 1, label: 'No sensors — fully manual monitoring' },
          { score: 2, label: 'A few sensors on 1–2 assets as pilot' },
          { score: 3, label: 'Sensors on 20–40% of critical assets' },
          { score: 4, label: 'Sensors on 60–80% of critical assets' },
          { score: 5, label: 'Full sensor coverage across all critical and major assets' },
        ],
      },
      {
        id: 'q11',
        text: 'Can your maintenance team access asset data and work orders remotely or via mobile?',
        options: [
          { score: 1, label: 'No — everything requires physical presence at a workstation' },
          { score: 2, label: 'Limited access via email or basic web portal' },
          { score: 3, label: 'Mobile access to work orders only' },
          { score: 4, label: 'Mobile access to work orders and real-time sensor data' },
          { score: 5, label: 'Full mobile platform: work orders, sensor data, guided workflows, escalation' },
        ],
      },
      {
        id: 'q12',
        text: 'How integrated are your maintenance systems with production and ERP systems?',
        options: [
          { score: 1, label: 'No integration — fully siloed' },
          { score: 2, label: 'Manual data transfers between systems' },
          { score: 3, label: 'Partial integration for work order and inventory' },
          { score: 4, label: 'Real-time data exchange between maintenance and production systems' },
          { score: 5, label: 'Fully integrated: maintenance, production, ERP, and analytics in one ecosystem' },
        ],
      },
    ],
  },
  {
    id: 'people',
    label: 'People & Skills',
    icon: 'Users',
    color: '#22c55e',
    description: 'The capabilities, training and culture of your maintenance workforce',
    questions: [
      {
        id: 'q13',
        text: 'What is the technical expertise level of your maintenance team?',
        options: [
          { score: 1, label: 'General operators with no specialized maintenance training' },
          { score: 2, label: 'Basic mechanical skills, mostly learned on the job' },
          { score: 3, label: 'Trained technicians with mechanical and some electrical knowledge' },
          { score: 4, label: 'Skilled technicians with vibration analysis and data interpretation ability' },
          { score: 5, label: 'Reliability engineers with advanced diagnostic and data science capabilities' },
        ],
      },
      {
        id: 'q14',
        text: 'How often does your maintenance team receive formal training?',
        options: [
          { score: 1, label: 'Rarely or never' },
          { score: 2, label: 'Once every 2–3 years if budget allows' },
          { score: 3, label: 'Annual training program' },
          { score: 4, label: 'Quarterly training with skills assessments' },
          { score: 5, label: 'Continuous learning culture: monthly training, certifications, cross-team knowledge sharing' },
        ],
      },
      {
        id: 'q15',
        text: 'Does your organization have dedicated reliability or condition monitoring engineers?',
        options: [
          { score: 1, label: 'No — maintenance is handled by production operators' },
          { score: 2, label: 'One person part-time handles maintenance planning' },
          { score: 3, label: 'A small dedicated maintenance team' },
          { score: 4, label: 'Dedicated maintenance team with a reliability engineer' },
          { score: 5, label: 'Reliability engineering team with condition monitoring specialists' },
        ],
      },
      {
        id: 'q16',
        text: 'How does leadership treat maintenance investment?',
        options: [
          { score: 1, label: 'Cost to minimize — maintenance budget is always first to be cut' },
          { score: 2, label: 'Necessary cost — reluctant but accepted' },
          { score: 3, label: 'Operational necessity — adequate budget allocated' },
          { score: 4, label: 'Strategic investment — leadership champions maintenance improvement' },
          { score: 5, label: 'Competitive advantage — reliability is a core business KPI with board visibility' },
        ],
      },
    ],
  },
  {
    id: 'process',
    label: 'Processes & Workflows',
    icon: 'GitBranch',
    color: '#ec4899',
    description: 'How maintenance activities are planned, executed and continuously improved',
    questions: [
      {
        id: 'q17',
        text: 'Do you have standardized maintenance procedures for critical assets?',
        options: [
          { score: 1, label: 'No procedures — technicians rely on experience' },
          { score: 2, label: 'Informal procedures known by senior technicians only' },
          { score: 3, label: 'Written SOPs exist but not consistently followed' },
          { score: 4, label: 'Digital SOPs embedded in work orders, regularly updated' },
          { score: 5, label: 'Digital guided workflows with checklists, photos, and compliance tracking' },
        ],
      },
      {
        id: 'q18',
        text: 'How do you manage spare parts inventory?',
        options: [
          { score: 1, label: 'No inventory management — we order parts when needed' },
          { score: 2, label: 'Manual tracking in spreadsheets' },
          { score: 3, label: 'CMMS-based inventory with min/max levels' },
          { score: 4, label: 'Automated reorder triggers based on consumption rates' },
          { score: 5, label: 'AI-optimized inventory linked to predictive maintenance schedules' },
        ],
      },
      {
        id: 'q19',
        text: 'When a machine fails, do you conduct formal root cause analysis?',
        options: [
          { score: 1, label: 'No — we fix it and move on' },
          { score: 2, label: 'Informal discussion, rarely documented' },
          { score: 3, label: 'RCA for major failures only, sometimes documented' },
          { score: 4, label: 'RCA for all unplanned failures with documented findings' },
          { score: 5, label: 'Structured RCA with corrective action tracking and recurrence prevention' },
        ],
      },
      {
        id: 'q20',
        text: 'How does your maintenance program incorporate continuous improvement?',
        options: [
          { score: 1, label: 'It doesn\'t — we do the same thing every year' },
          { score: 2, label: 'Occasional improvements when problems become too painful' },
          { score: 3, label: 'Annual review of maintenance practices' },
          { score: 4, label: 'Quarterly improvement cycles with measurable targets' },
          { score: 5, label: 'Embedded CI culture: monthly reviews, KPI dashboards, cross-functional teams' },
        ],
      },
    ],
  },
];

export const MATURITY_LEVELS = [
  {
    level: 1,
    name: 'Reactive',
    range: [1, 2],
    color: '#ef4444',
    bg: '#fef2f2',
    tagline: 'Fix it when it breaks',
    description:
      'Your facility operates in a constant state of firefighting. Maintenance is unplanned, data is minimal, and failures dictate your schedule rather than the other way around.',
  },
  {
    level: 2,
    name: 'Preventive',
    range: [2, 3],
    color: '#f97316',
    bg: '#fff7ed',
    tagline: 'Scheduled but not smart',
    description:
      'You have some structure, but maintenance happens on a calendar rather than based on actual machine condition. You\'re preventing some failures but over-maintaining healthy assets and still missing others.',
  },
  {
    level: 3,
    name: 'Predictive',
    range: [3, 4],
    color: '#eab308',
    bg: '#fefce8',
    tagline: 'Data-informed decisions',
    description:
      'You\'re using condition data to inform maintenance decisions on at least some assets. You\'re moving from time-based to condition-based maintenance — reducing unnecessary work and catching real failures earlier.',
  },
  {
    level: 4,
    name: 'Prescriptive',
    range: [4, 5.1],
    color: '#22c55e',
    bg: '#f0fdf4',
    tagline: 'AI-driven reliability',
    description:
      'Your maintenance program is a strategic business advantage. AI and machine learning don\'t just predict failures — they prescribe exactly what to do, when, and why. Reliability is a competitive differentiator.',
  },
];
