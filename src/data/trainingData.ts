import { DayRoadmapItem } from '../types/compliance';

export const PART_A_TRAINING_MODULES = [
  {
    id: 'mod-1',
    title: '1. Multi-Agent AI System Architecture for Financial Compliance',
    category: 'Core Agentic AI Systems',
    readTime: '12 min',
    summary: 'Foundations of autonomous agent design, agent-to-agent (A2A) protocols, FIPA-ACL performatives, and shared memory blackboard architectures in tier-2 banking operations.',
    keyTakeaways: [
      'Separation of concerns: Quantitative surveillance (TMA), semantic NLP intent (CSA), statutory ontology (RUTA), and evidentiary fusion (RGAA)',
      'Blackboard / Global State Graph with vector indexing preventing cross-agent hallucination',
      'FIPA-ACL communication primitives: INFORM, PROPOSE, QUERY, DISPUTE, CONFIRM, and ESCALATE'
    ],
    technicalDeepDive: `In enterprise multi-agent compliance systems, agents operate not as isolated chatbot endpoints, but as stateful autonomous micro-workers coordinated via a directed acyclic graph (DAG) or state-graph engine (e.g. LangGraph / AutoGen / CrewAI). 

1. Transaction Monitor Agent (TMA-01): Receives FIX 5.0 and SWIFT MT103/MT202 streaming order events. Employs rolling statistical windows (Z-score, Order-to-Trade ratio, and VWAP slippage models) to output numeric confidence scores [0.0 - 1.0].
2. Communication Scanner Agent (CSA-02): Subscribes to natural language message queues (Bloomberg chat, Symphony, eDiscovery mobile extracts). Uses fine-tuned domain LLMs and semantic embeddings to detect off-channel deflection, promissory fraud, and MNPI tipping.
3. Regulatory Update Tracker Agent (RUTA-03): Maintains a live Neo4j / GraphRAG statutory ontology mapped to SEC, FCA, FINRA, OFAC, and CFTC enforcement precedents. Injects statutory weightings into agent deliberations.
4. Report Generator & Audit Agent (RGAA-04): Synthesizes multi-agent evidence hashes, computes Bayesian composite risk metrics, executes SHA-256 Merkle-tree audit logging, and drafts standardized FinCEN Form 111 SARs.`
  },
  {
    id: 'mod-2',
    title: '2. Inter-Agent Conflict Resolution & Bayesian Evidentiary Fusion',
    category: 'Conflict Resolution & Math',
    readTime: '15 min',
    summary: 'Mathematical models for resolving contradictions between quantitative trading signals and natural language sentiment, including Bayesian fusion and statutory precedence overrides.',
    keyTakeaways: [
      'Formula for Bayesian Evidentiary Fusion: P(Violation | TMA, CSA, RUTA) = [P(TMA|V) * P(CSA|V) * P(RUTA|V)] / Normalizer',
      'Statutory Precedence Overrides: Legal mandates (OFAC sanctions, SEA 17a-4) supersede desk discretionary hedging claims',
      'Automated Escalation Triggers: Confidence disparity > 0.35 forces cross-agent debate before L2/L3 HITL handoff'
    ],
    technicalDeepDive: `A critical challenge in compliance AI is resolving inter-agent disagreement. For instance, TMA may observe a standard algorithmic delta hedge (low risk), while CSA uncovers off-channel collusion chatter indicating market manipulation (critical risk).

To resolve this without false positive paralysis:
1. Bayesian Evidentiary Fusion: Quantifies conditional probability of statutory violation by weighting each agent's historical precision and confidence interval.
2. Regulatory Precedence Matrix: If RUTA-03 identifies a strict-liability statutory rule (e.g. OFAC SDN list match or unmonitored WhatsApp communication), the regulatory rulebook strictly overrides benign trading explanations.
3. Cross-Agent Debate Cycle: When agent confidence delta exceeds 0.35, the coordinator triggers a structured debate turn (A2A DISPUTE performative), forcing agents to inspect each other's scratchpads before final score commitment.`
  },
  {
    id: 'mod-3',
    title: '3. Regulatory Handbook: SEC, FCA, FINRA & OFAC Enforcement Frameworks',
    category: 'Global Financial Regulations',
    readTime: '18 min',
    summary: 'In-depth statutory review of pivotal compliance mandates across US and UK jurisdictions governing market abuse, book & record retention, and sanctions enforcement.',
    keyTakeaways: [
      'SEC Rule 10b-5 & Shadow Trading: Fraudulent manipulative schemes and insider trading in economically linked competitor equities (SEC v. Panuwat)',
      'SEC Exchange Act Rule 17a-4(b)(4): Mandatory 3-year preservation of all electronic communications and zero tolerance for unmonitored personal messaging apps',
      'FCA Market Abuse Regulation (MAR): Rigorous UK/EU surveillance on ramping, benchmark fixing, and mandatory Suspicious Transaction and Order Reports (STORs)',
      'OFAC Economic Sanctions (31 CFR Parts 500-598): Strict liability for processing transactions or trade finance involving Specially Designated Nationals (SDNs)'
    ],
    technicalDeepDive: `Compliance engineers must align LLM guardrails with statutory legal definitions.
- SEC Rule 10b-5: Requires showing deceptive conduct, scienter (intent or recklessness), and connection with purchase/sale of securities.
- FINRA Rule 3110 / 3120: Focuses on supervisory control systems; firms cannot defend rogue trader losses by arguing 'lack of knowledge' if supervisory controls were defective or rubber-stamped.
- Bank Secrecy Act (BSA) & FinCEN: Requires Suspicious Activity Reports (SARs) within 30 days for transactions >= $5,000 involving potential structuring, money laundering, or sanctions evasion.`
  },
  {
    id: 'mod-4',
    title: '4. Prompt Engineering & Guardrails for Compliance LLMs',
    category: 'LLM Engineering & Safety',
    readTime: '10 min',
    summary: 'Techniques for few-shot prompt structuring, hallucination mitigation, strict JSON schema output formatting, and cryptographic audit hashing in financial compliance systems.',
    keyTakeaways: [
      'Grounding prompts strictly in extracted trade logs and chat transcript metadata',
      'Enforcing strict JSON Schema outputs using structured output configurations',
      'Implementing negative constraints to prevent speculation and ensure evidentiary citations'
    ],
    technicalDeepDive: `To prevent hallucinations in high-stakes regulatory environments:
1. Grounding Mandate: Agents are instructed that every assertion in a Suspicious Activity Report (SAR) narrative must be accompanied by an explicit data artifact hash (e.g. Order ID, Timestamp, Chat Transcript ID).
2. Temperature Calibration: Setting temperature to 0.1 - 0.2 for deterministic statutory compliance analysis.
3. Cryptographic Merkle-Tree Chaining: Every prompt, model input, and generated decision is signed with SHA-256 and linked to the previous audit block, creating an immutable audit trail for regulatory inspection.`
  }
];

export const PART_D_ROADMAP: DayRoadmapItem[] = [
  {
    day: 1,
    title: 'Day 1: Project Kickoff & Tier-2 Banking Surveillance Domain Modeling',
    phase: 'Phase 1: Ingestion & Taxonomy',
    objectives: [
      'Define Tier-2 global bank trading desk taxonomy (Equities, Fixed Income, FX Derivatives, Syndicated Lending)',
      'Map regulatory perimeter across SEC, FCA, FINRA, OFAC, and FinCEN mandates',
      'Establish GitHub repo, TypeScript environment, and core data structures'
    ],
    technicalDeliverables: [
      'Architecture Blueprint & Data Dictionary (/src/types/compliance.ts)',
      'Synthesized FIX 5.0 trade feed & Bloomberg chat mock datasets'
    ],
    evaluationRubric: 'Completeness of trading taxonomy and alignment with real-world tier-2 banking desks.',
    suggestedHours: 6
  },
  {
    day: 2,
    title: 'Day 2: Data Ingestion Pipelines & FIX / SWIFT / Chat Parsers',
    phase: 'Phase 1: Ingestion & Taxonomy',
    objectives: [
      'Implement structured parsers for FIX 4.4/5.0 execution logs and SWIFT MT103/MT202 wire messages',
      'Build multi-channel NLP tokenizer for Bloomberg, Symphony, and WhatsApp mobile extracts'
    ],
    technicalDeliverables: [
      'Trade Ingestion Engine with schema validation',
      'Chat transcript sanitizer and metadata tagger'
    ],
    evaluationRubric: 'Zero schema errors across 20 baseline compliance datasets.',
    suggestedHours: 7
  },
  {
    day: 3,
    title: 'Day 3: Statutory Knowledge Graph & Regulatory Vector Store Setup',
    phase: 'Phase 1: Ingestion & Taxonomy',
    objectives: [
      'Build GraphRAG / vector index of SEC, FCA, FINRA, and OFAC statutory codes and penalty precedents',
      'Develop RUTA-03 statutory embedding retrieval pipeline'
    ],
    technicalDeliverables: [
      'Regulatory Knowledge Base with 100+ statutory articles and enforcement cases',
      'Statutory search & similarity scoring API'
    ],
    evaluationRubric: 'Accuracy of statutory rule retrieval for input compliance violations (>95%).',
    suggestedHours: 6
  },
  {
    day: 4,
    title: 'Day 4: Agent 1 - Transaction Monitor Agent (TMA-01) Engineering',
    phase: 'Phase 2: Agent Autonomy & A2A',
    objectives: [
      'Build TMA-01 core quantitative surveillance algorithms (Order-to-Trade Ratio, Spoofing, Wash Sales)',
      'Implement synthetic derivative leverage and margin deficit detectors'
    ],
    technicalDeliverables: [
      'TMA-01 autonomous agent class with configurable risk thresholds',
      'Unit test suite validating detection on wash trades, spoofing, and swap concentration'
    ],
    evaluationRubric: 'Precision and recall on structured market manipulation test cases.',
    suggestedHours: 8
  },
  {
    day: 5,
    title: 'Day 5: Agent 2 - Communication Scanner Agent (CSA-02) Engineering',
    phase: 'Phase 2: Agent Autonomy & A2A',
    objectives: [
      'Build CSA-02 multi-modal NLP intent classifier for off-channel deflection and MNPI tipping',
      'Implement financial slang dictionary and promissory language extractor'
    ],
    technicalDeliverables: [
      'CSA-02 autonomous agent class with zero-shot and few-shot intent classification',
      'Off-channel detection module (WhatsApp/Signal trigger keywords)'
    ],
    evaluationRubric: 'F1 score > 0.90 on communication sentiment and collusion classification.',
    suggestedHours: 8
  },
  {
    day: 6,
    title: 'Day 6: Agent 3 & 4 - RUTA-03 & Report Generator (RGAA-04) Engineering',
    phase: 'Phase 2: Agent Autonomy & A2A',
    objectives: [
      'Implement RUTA-03 statutory delta evaluator and penalty calculator',
      'Implement RGAA-04 automated FinCEN SAR Form 111 and FCA STOR narrative generator'
    ],
    technicalDeliverables: [
      'RUTA-03 and RGAA-04 operational agent classes',
      'Standardized SAR narrative templating engine with statutory grounding'
    ],
    evaluationRubric: 'Compliance of generated SAR narratives with FinCEN Form 111 formatting standards.',
    suggestedHours: 7
  },
  {
    day: 7,
    title: 'Day 7: Inter-Agent Communication Protocol (A2A) & Shared Blackboard',
    phase: 'Phase 2: Agent Autonomy & A2A',
    objectives: [
      'Design and implement FIPA-ACL JSON message bus (INFORM, PROPOSE, QUERY, DISPUTE, ESCALATE)',
      'Build thread-safe global blackboard memory for shared agent context'
    ],
    technicalDeliverables: [
      'A2A Event Bus & Message Router',
      'Blackboard State Manager with correlation ID tracking'
    ],
    evaluationRubric: 'Zero race conditions or message drops during multi-agent concurrent execution.',
    suggestedHours: 8
  },
  {
    day: 8,
    title: 'Day 8: Mathematical Conflict Resolution & Bayesian Evidentiary Fusion',
    phase: 'Phase 3: Conflict Resolution & Memory',
    objectives: [
      'Implement Bayesian Evidentiary Fusion algorithm for multi-agent risk score weighting',
      'Build Regulatory Precedence Matrix and cross-agent debate protocol'
    ],
    technicalDeliverables: [
      'Conflict Resolution Engine class with math fusion and dispute arbitration',
      'Confidence interval and risk disparity calculator'
    ],
    evaluationRubric: 'Mathematical correctness of Bayesian risk fusion across contradictory agent signals.',
    suggestedHours: 8
  },
  {
    day: 9,
    title: 'Day 9: Cryptographic Audit Trail & Merkle-Tree Hash Chaining',
    phase: 'Phase 3: Conflict Resolution & Memory',
    objectives: [
      'Implement SHA-256 Merkle-tree hash chaining for all agent inputs, thoughts, and decisions',
      'Build tamper-proof audit log export and verification tool'
    ],
    technicalDeliverables: [
      'Cryptographic Audit Chain Ledger module',
      'Audit log verifier ensuring zero tampering'
    ],
    evaluationRubric: 'Complete SHA-256 integrity validation on multi-agent execution blocks.',
    suggestedHours: 6
  },
  {
    day: 10,
    title: 'Day 10: Human-in-the-Loop (HITL) Escalation Pipeline & UI',
    phase: 'Phase 4: HITL & SAR Generation',
    objectives: [
      'Build multi-tier HITL escalation workflow (L1 Analyst -> L2 Officer -> L3 CCO / Legal)',
      'Design interactive decision interface with 1-click approvals, overrides, and re-audit triggers'
    ],
    technicalDeliverables: [
      'HITL Workflow Manager and approval modal',
      'Override rationale tracking and audit logging'
    ],
    evaluationRubric: 'Seamless human oversight with clear rationale recording.',
    suggestedHours: 7
  },
  {
    day: 11,
    title: 'Day 11: Real-Time Live Multi-Agent Simulation Command Center UI',
    phase: 'Phase 4: HITL & SAR Generation',
    objectives: [
      'Build interactive agent topology graph with live animated message pulses',
      'Implement step-by-step observable reasoning feed with internal scratchpad inspection'
    ],
    technicalDeliverables: [
      'Interactive SVG Agent Topology Graph',
      'Real-time reasoning stream and telemetry meters'
    ],
    evaluationRubric: 'High-polish UI responsiveness and transparent visibility into agent internal states.',
    suggestedHours: 8
  },
  {
    day: 12,
    title: 'Day 12: Scenario Validation Suite (Scenarios 1 to 10 - SEC/CFTC Cases)',
    phase: 'Phase 5: Red Teaming & Validation',
    objectives: [
      'Run and validate Scenarios 1-10 (Archegos, Off-channel comms, Flash Crash spoofing, London Whale, 1MDB)',
      'Tune agent thresholds to eliminate false positives and false negatives'
    ],
    technicalDeliverables: [
      'Automated Benchmark Test Runner for Scenarios 1-10',
      'Threshold calibration report'
    ],
    evaluationRubric: '100% detection accuracy on Scenarios 1-10 with zero false negative failures.',
    suggestedHours: 7
  },
  {
    day: 13,
    title: 'Day 13: Scenario Validation Suite (Scenarios 11 to 20 - OFAC/FCA/Lending)',
    phase: 'Phase 5: Red Teaming & Validation',
    objectives: [
      'Run and validate Scenarios 11-20 (Crypto mixer layering, Reg BI churning, SDR reporting, Front-running, Dual-use tech, Structuring)',
      'Verify cross-jurisdictional compliance handling'
    ],
    technicalDeliverables: [
      'Benchmark Test Suite for Scenarios 11-20',
      'Cross-jurisdiction compliance matrix'
    ],
    evaluationRubric: '100% detection accuracy across all 20 enforcement scenarios.',
    suggestedHours: 7
  },
  {
    day: 14,
    title: 'Day 14: Gamified Compliance Lab & No-Code Platform Canvas',
    phase: 'Phase 5: Red Teaming & Validation',
    objectives: [
      'Build interactive Gamified Compliance Officer Challenge mode with scoring',
      'Construct Part E Visual Multi-Agent Workflow Canvas Builder'
    ],
    technicalDeliverables: [
      'Interactive Compliance Challenge & Quiz Lab',
      'Visual Drag-and-Connect Workflow Canvas'
    ],
    evaluationRubric: 'Engaging educational mechanics and intuitive visual workflow builder.',
    suggestedHours: 8
  },
  {
    day: 15,
    title: 'Day 15: Final Certification Dossier, SAR Export & Submission Package',
    phase: 'Phase 5: Red Teaming & Validation',
    objectives: [
      'Assemble executive certification dossier and official FinCEN SAR PDF/JSON export engine',
      'Complete red-teaming adversarial audit and final system verification'
    ],
    technicalDeliverables: [
      'Full Multi-Agent Compliance Monitoring System production build',
      'Official Executive Certification Dossier and SAR Generator'
    ],
    evaluationRubric: 'Comprehensive project completion meeting all undergraduate/MBA academic standards.',
    suggestedHours: 6
  }
];

export const PART_E_PLATFORM_GUIDE = [
  {
    name: 'LangGraph (LangChain)',
    type: 'Code-First State Graph Framework',
    primaryUse: 'Cyclic Multi-Agent State Machines & Human-in-the-Loop Workflows',
    pros: ['First-class cyclic state graphs with checkpointing', 'Native human-in-the-loop pause and resume capabilities', 'Excellent integration with LangSmith observability'],
    cons: ['Steeper learning curve for non-engineers', 'Requires Python/TypeScript orchestration code'],
    fitForBanking: 'BEST FOR: Core production state-machine orchestration where complex cycles, debate loops, and transactional state persistence are required.'
  },
  {
    name: 'Microsoft AutoGen',
    type: 'Conversational Multi-Agent Framework',
    primaryUse: 'Group Chat Deliberations, Code Execution & Multi-Agent Debates',
    pros: ['Natural multi-agent group conversation dynamics', 'Built-in code execution and tool calling', 'Flexible custom speaker selection strategies'],
    cons: ['Less deterministic state flow than LangGraph', 'Potential for unbounded token consumption in runaway debates'],
    fitForBanking: 'BEST FOR: Complex cross-agent debate cycles and investigative deep-dives where multiple specialized personas critique findings.'
  },
  {
    name: 'CrewAI',
    type: 'Role-Playing Multi-Agent Framework',
    primaryUse: 'Hierarchical Task Delegation & Process Automation',
    pros: ['Intuitive role, goal, and backstory agent definitions', 'Clean sequential and hierarchical execution flows', 'Rapid prototyping speed'],
    cons: ['Limited fine-grained state control for complex branching', 'Higher latency in multi-tiered crew handoffs'],
    fitForBanking: 'BEST FOR: Standardized end-to-end report generation pipelines (e.g. Ingestion -> Review -> SAR Drafting).'
  },
  {
    name: 'Palantir Foundry / AIP',
    type: 'Enterprise Big Data & Agentic Ontology Platform',
    primaryUse: 'Banking Enterprise Data Fabric & Secure Action Execution',
    pros: ['Industrial-grade data lineage and access controls', 'Direct integration with core banking transactional databases', 'Enterprise security and audit compliance'],
    cons: ['Proprietary high enterprise licensing cost', 'Requires dedicated deployment infrastructure'],
    fitForBanking: 'BEST FOR: Tier-1 / Tier-2 bank enterprise deployment connecting multi-agent systems to live core banking ledgers.'
  },
  {
    name: 'NICE Actimize / Smarsh',
    type: 'Legacy Financial Surveillance Platforms',
    primaryUse: 'Rule-based Trade and Electronic Communication Surveillance',
    pros: ['Decades of established regulatory compliance certifications', 'Pre-configured compliance alert rulebooks for SEC/FCA'],
    cons: ['High false positive rates (often >90%)', 'Brittle rule-based thresholds that fail on novel multi-modal manipulation'],
    fitForBanking: 'BEST FOR: Baseline regulatory compliance reporting, but requires modern GenAI / Multi-Agent layer to filter false positives.'
  }
];
