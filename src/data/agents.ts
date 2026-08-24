import { AgentProfile } from '../types/compliance';

export const COMPLIANCE_AGENTS: AgentProfile[] = [
  {
    id: 'TMA-01',
    code: 'TMA-01',
    name: 'Transaction Monitor Agent',
    shortName: 'Transaction Monitor',
    role: 'Quantitative Surveillance & Order-Flow Forensics',
    badgeColor: 'emerald',
    iconName: 'Activity',
    description: 'Surveils high-frequency order books, OTC bilateral swaps, loan-to-value underwriting ratios, SWIFT wire routing, and cross-desk execution footprints for quantitative market manipulation and sanctions breaches.',
    coreObjectives: [
      'Detect wash sales, spoofing, quote layering, and marking the close in real-time order books',
      'Identify synthetic leverage concealment and concentrated derivative swap accumulation (Archegos pattern)',
      'Screen SWIFT MT103/MT202 wires and letters of credit against OFAC/UN/EU SDN sanctioned entity databases',
      'Flag structured deposits (smurfing below $10K CTR threshold) and predatory APR discrepancies in retail lending'
    ],
    dataSources: [
      'FIX 4.4/5.0 Order Execution Feeds',
      'Swap Data Repositories (DTCC / SDR)',
      'Loan Origination Systems (Encompass/Finastra)',
      'SWIFT MT103 Wire Feeds & ACH Batches'
    ],
    algorithms: [
      'Order-to-Trade Ratio (OTR) Anomaly Thresholding',
      'Volume-Weighted Execution Price Drift (VWAP vs NBBO)',
      'Levenshtein Fuzzy Match on OFAC Specially Designated Nationals',
      'Bayesian Structuring Velocity Index'
    ],
    fipaPerformatives: ['INFORM(AnomalyDetected)', 'PROPOSE(ExecutionHold)', 'QUERY(TraderIntent)']
  },
  {
    id: 'CSA-02',
    code: 'CSA-02',
    name: 'Communication Scanner Agent',
    shortName: 'Comms Scanner',
    role: 'Multi-Modal NLP & Collusion Intent Surveillance',
    badgeColor: 'sky',
    iconName: 'MessageSquareText',
    description: 'Ingests authorized channels (Bloomberg chat, Symphony, corporate email) and off-channel forensic dumps (WhatsApp, Signal, Telegram, voice transcripts) to uncover intent, MNPI leaks, benchmark collusion, and regulatory evasion.',
    coreObjectives: [
      'Identify off-channel migration cues ("take this offline", "ping my personal cell", "delete this chat")',
      'Detect Material Non-Public Information (MNPI) tipping ahead of M&A, earnings, and regulatory announcements',
      'Surveil trader chat rooms for benchmark rate fixing (LIBOR/EURIBOR/FX 4pm fixing collusion)',
      'Uncover promissory representations, fee concealment, and deceptive loan term disclosures to retail clients'
    ],
    dataSources: [
      'Bloomberg Chat & Symphony Transcripts',
      'Enterprise Microsoft 365 Exchange & Teams',
      'Mobile Device Management (MDM) eDiscovery Dumps',
      'Trader Turret Voice Audio NLP Transcription'
    ],
    algorithms: [
      'Domain-Adapted Financial Intent Classification LLM',
      'Coded Euphemism & Jargon Semantic Proximity Embedding',
      'Sentiment Drift & Stress-induced Collusion Vectorizing',
      'Deceptive Guarantees & Promissory Statement Pattern Extraction'
    ],
    fipaPerformatives: ['INFORM(IntentConfirmed)', 'DISPUTE(BenignHedgingClaim)', 'PROPOSE(MobileDeviceAudit)']
  },
  {
    id: 'RUTA-03',
    code: 'RUTA-03',
    name: 'Regulatory Update Tracker Agent',
    shortName: 'Reg Update Tracker',
    role: 'Statutory Knowledge Graph & Delta Impact Evaluator',
    badgeColor: 'amber',
    iconName: 'Scale',
    description: 'Continuously monitors statutory feeds, regulatory circulars, and enforcement notices from SEC, FCA, FINRA, OFAC, CFTC, and Basel Committee, dynamically updating the active compliance rulebook and penalty matrices.',
    coreObjectives: [
      'Ingest real-time regulatory circulars and legislative updates (SEC Rule 10b-5, FCA MAR, FINRA 3110, OFAC 31 CFR 560)',
      'Map incoming anomalies to active statutory articles and calculate historical maximum enforcement penalties',
      'Identify regulatory policy deltas (e.g. SEC sweeping focus on unmonitored WhatsApp use, enhanced Basel III capital buffers)',
      'Enforce strict regulatory hierarchy over desk internal discretionary guidelines'
    ],
    dataSources: [
      'SEC Edgar & Enforcement Action RSS/APIs',
      'FCA Handbook & Enforcement Notices',
      'FINRA Disciplinary Actions & Regulatory Notices',
      'US Treasury OFAC Sanctions List & Executive Orders'
    ],
    algorithms: [
      'Statutory Knowledge Graph (Neo4j / GraphRAG)',
      'Regulatory Severity Matrix & Precedence Weighting',
      'Cross-Jurisdictional Conflict Arbitrage Engine',
      'Automated Rulebook Delta Embeddings'
    ],
    fipaPerformatives: ['INFORM(RuleBreached)', 'CONFIRM(StatutoryMandate)', 'ESCALATE(ImmediateLegalReferral)']
  },
  {
    id: 'RGAA-04',
    code: 'RGAA-04',
    name: 'Report Generator & Audit Agent',
    shortName: 'Report & Audit Agent',
    role: 'Evidentiary Synthesis, SAR Drafting & Cryptographic Audit',
    badgeColor: 'violet',
    iconName: 'FileCheck',
    description: 'Fuses multi-agent evidentiary payloads, computes composite Bayesian risk scores, resolves agent debates, drafts audit-grade FinCEN Suspicious Activity Reports (SARs) and FCA STORs, and maintains SHA-256 immutable audit chains.',
    coreObjectives: [
      'Synthesize transaction anomalies, comms transcripts, and statutory citations into a single cohesive narrative',
      'Draft standardized FinCEN Form 111 (SAR), UK National Crime Agency (NCA) SAR, and FCA STOR dossiers',
      'Generate cryptographic SHA-256 hash chains for tamper-proof regulatory supervisory inspection',
      'Manage Human-in-the-Loop (HITL) workflows with 1-click approvals, desk freezes, or override audit trails'
    ],
    dataSources: [
      'Multi-Agent Blackboard Memory & A2A Event Bus',
      'FinCEN SAR XML Schema v1.4 & FCA STOR Template',
      'Immutable Audit Hash Ledger',
      'Executive Compliance Dashboard State'
    ],
    algorithms: [
      'Multi-Agent Bayesian Evidentiary Fusion',
      'Automated Regulatory Narrative Generation with Grounding',
      'Merkle-Tree Cryptographic Audit Chaining',
      'Quantified Financial & Penalty Exposure Calculation'
    ],
    fipaPerformatives: ['CONFIRM(ConsensusFormed)', 'PROPOSE(SARFiling)', 'INFORM(AuditChainCommitted)']
  }
];
