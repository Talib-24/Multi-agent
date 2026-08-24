export type AgentId = 'TMA-01' | 'CSA-02' | 'RUTA-03' | 'RGAA-04' | 'CONFLICT-ENGINE' | 'HITL-ESC';

export interface AgentProfile {
  id: AgentId;
  code: string;
  name: string;
  shortName: string;
  role: string;
  badgeColor: string;
  iconName: string;
  description: string;
  coreObjectives: string[];
  dataSources: string[];
  algorithms: string[];
  fipaPerformatives: string[];
}

export type RegulatorType =
  | 'SEC'
  | 'FCA'
  | 'FINRA'
  | 'OFAC'
  | 'CFTC'
  | 'FinCEN'
  | 'PRA'
  | 'DOJ'
  | 'ESMA'
  | 'BIS'
  | 'OCC'
  | 'Fed'
  | 'FRB'
  | 'MAS'
  | 'DFS'
  | 'FINMA'
  | 'IRS-CI';

export type ComplianceDomain =
  | 'Trading Operations'
  | 'Lending Activities'
  | 'Customer Communications'
  | 'Anti-Money Laundering (AML)'
  | 'Market Conduct';

export type RiskSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface TradeRecord {
  timestamp: string;
  orderId: string;
  instrument: string;
  side: 'BUY' | 'SELL' | 'SWAP' | 'OPTION';
  quantity: number | string;
  price: number | string;
  venue: string;
  traderId: string;
  desk: string;
  flagNotes?: string;
}

export interface CommunicationLog {
  timestamp: string;
  channel:
    | 'Bloomberg Chat'
    | 'Symphony'
    | 'WhatsApp (Off-Channel)'
    | 'Email'
    | 'Voice Transcript'
    | 'Signal'
    | 'Telegram'
    | 'Slack';
  sender: string;
  receiver: string;
  messageText: string;
  metadata?: {
    deviceType?: string;
    isEncrypted?: boolean;
    isAuthorizedChannel?: boolean;
  };
}

export interface RegulatoryCitation {
  regulator: RegulatorType;
  ruleCode: string;
  ruleTitle: string;
  statutorySummary: string;
  historicalPrecedent: string;
  maxPenaltyPotential: string;
}

export interface AgentTraceStep {
  agentId: AgentId;
  agentName: string;
  stepNumber: number;
  timestamp: string;
  thought: string;
  action: string;
  toolInvoked: string;
  scratchpad: {
    signalsDetected: string[];
    evidenceReferences: string[];
    confidence: number;
    rawOutput?: any;
  };
}

export interface A2AMessage {
  id: string;
  correlationId: string;
  sender: AgentId;
  receiver: AgentId | 'BROADCAST' | 'BLACKBOARD' | 'CONFLICT-ENGINE';
  performative: 'INFORM' | 'PROPOSE' | 'QUERY' | 'DISPUTE' | 'CONFIRM' | 'ESCALATE';
  timestamp: string;
  payload: {
    thesis: string;
    riskScore: number;
    evidenceHashes: string[];
    urgency: 'IMMEDIATE' | 'HIGH' | 'ROUTINE';
  };
}

export interface ConflictResolutionData {
  conflictIdentified: boolean;
  conflictingAgents?: AgentId[];
  tmaRiskScore: number;
  csaRiskScore: number;
  rutaRiskMultiplier: number;
  disputeRationale: string;
  resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION' | 'REGULATORY_PRECEDENCE_OVERRIDE' | 'WEIGHTED_CONSENSUS';
  compositeRiskScore: number;
  confidenceInterval: [number, number];
  requiresHitlEscalation: boolean;
  escalationLevel: 'L1_ANALYST' | 'L2_COMPLIANCE_OFFICER' | 'L3_CCO_LEGAL';
}

export type ConflictResolutionResult = ConflictResolutionData;

export interface SarDossier {
  sarFilingMandatory: boolean;
  suspiciousActivityType: string;
  summaryNarrative: string;
  targetedEntities: string[];
  quantifiedExposure: string;
  recommendedActions: string[];
  immutableSha256: string;
}

export interface HitlDecision {
  decisionId: string;
  scenarioId: string;
  officerName: string;
  officerRole: 'TIER1_ANALYST' | 'SENIOR_COMPLIANCE_OFFICER' | 'CHIEF_COMPLIANCE_OFFICER';
  decision: 'CONFIRM_SAR' | 'OVERRIDE_BENIGN' | 'REQUEST_ADDITIONAL_TRACE' | 'REFER_LEGAL';
  justification: string;
  timestamp: string;
  sarSubmissionApproved: boolean;
  freezeDeskActionRequested: boolean;
  tamperProofSignature: string;
}

export interface ComplianceScenario {
  id: string;
  scenarioNumber: number;
  title: string;
  primaryRegulator: RegulatorType;
  secondaryRegulators?: RegulatorType[];
  domain: ComplianceDomain;
  severity: RiskSeverity;
  historicalCaseName: string;
  enforcementYear: number;
  totalFinesImposed: string;
  executiveSummary: string;
  failureMechanism: string;
  howMultiAgentPrevents: string;
  tradingLogs: TradeRecord[];
  communicationLogs: CommunicationLog[];
  applicableRules: RegulatoryCitation[];
  defaultAgentTraces: AgentTraceStep[];
  defaultA2AMessages: A2AMessage[];
  defaultConflictResolution: ConflictResolutionData;
  sarDossier: SarDossier;
}

export interface UserChallengeQuestion {
  id: string;
  scenarioId: string;
  question: string;
  roleContext: 'Tier-1 Junior Surveillance Analyst' | 'Senior Compliance Officer' | 'Chief Compliance Officer (CCO)';
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    rationale: string;
  }[];
  regulatoryReference: string;
  points: number;
}

export interface AuditBlock {
  blockIndex: number;
  timestamp: string;
  scenarioId: string;
  caseTitle: string;
  agentId: AgentId;
  actionTaken: string;
  compositeRiskScore: number;
  hitlDecision?: {
    reviewerName: string;
    decision: 'APPROVED_SAR_FILING' | 'DISMISSED_FALSE_POSITIVE' | 'RE_INVESTIGATE' | 'DESK_FREEZE';
    overrideNotes: string;
  };
  previousHash: string;
  currentHash: string;
}

export interface DayRoadmapItem {
  day: number;
  title: string;
  phase:
    | 'Phase 1: Ingestion & Taxonomy'
    | 'Phase 2: Agent Autonomy & A2A'
    | 'Phase 3: Conflict Resolution & Memory'
    | 'Phase 4: HITL & SAR Generation'
    | 'Phase 5: Red Teaming & Validation';
  objectives: string[];
  technicalDeliverables: string[];
  evaluationRubric: string;
  suggestedHours: number;
}
