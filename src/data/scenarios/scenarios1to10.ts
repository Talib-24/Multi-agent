import { ComplianceScenario } from '../../types/compliance';

export const SCENARIOS_1_TO_10: ComplianceScenario[] = [
  {
    id: 'scen-01',
    scenarioNumber: 1,
    title: 'Archegos Synthetic Swap Leverage & Concealment',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['CFTC', 'FINRA'],
    domain: 'Trading Operations',
    severity: 'CRITICAL',
    historicalCaseName: 'SEC v. Archegos Capital Management, Bill Hwang & Patrick Halligan',
    enforcementYear: 2022,
    totalFinesImposed: '$5.4 Billion in bank counterparty losses & Criminal Fraud Charges',
    executiveSummary: 'Archegos used Total Return Swaps (TRS) across multiple prime brokers to accumulate massive, secret 50%+ economic stakes in ViacomCBS and Discovery without triggering SEC Section 13(d) public disclosure filings.',
    failureMechanism: 'Bilateral OTC derivatives masked aggregate concentration; single-prime surveillance systems failed to cross-check synthetic swap exposure across multiple clearing entities.',
    howMultiAgentPrevents: 'TMA-01 tracks synthetic delta exposure and cross-clearing swap volumes; CSA-02 detects prime broker margin negotiation pressure; RUTA-03 triggers Dodd-Frank Title VII reporting alerts.',
    tradingLogs: [
      { timestamp: '2021-03-22 09:32:15', orderId: 'TRS-NYC-8821', instrument: 'VIAC TRS (Total Return Swap)', side: 'BUY', quantity: '$450,000,000 Notional', price: '$98.40', venue: 'Bilateral OTC', traderId: 'TRADER_BH', desk: 'Synthetics & Equity Financing' },
      { timestamp: '2021-03-23 11:14:02', orderId: 'TRS-LDN-9912', instrument: 'DISCA TRS', side: 'BUY', quantity: '$320,000,000 Notional', price: '$72.10', venue: 'Bilateral OTC', traderId: 'TRADER_BH', desk: 'Synthetics & Equity Financing' },
      { timestamp: '2021-03-24 15:45:00', orderId: 'EQ-NYSE-1002', instrument: 'VIAC Common Stock', side: 'SELL', quantity: '15,000,000 shares', price: '$42.50', venue: 'NYSE Block', traderId: 'PRIME_LIQ', desk: 'Default Liquidation' }
    ],
    communicationLogs: [
      { timestamp: '2021-03-22 14:12:00', channel: 'Bloomberg Chat', sender: 'PrimeBroker_CreditRisk', receiver: 'HedgeFund_CFO', messageText: 'Your aggregate gross notional in VIAC exceeds 400% of collateral buffer. Are other prime brokers holding equivalent swap positions?' },
      { timestamp: '2021-03-22 14:14:30', channel: 'Bloomberg Chat', sender: 'HedgeFund_CFO', receiver: 'PrimeBroker_CreditRisk', messageText: 'No, this is our primary allocation. Positions across other desks are neutral market hedges.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: 'Section 10(b) & Rule 10b-5', ruleTitle: 'Employment of Manipulative and Deceptive Practices', statutorySummary: 'Misleading counterparties regarding true portfolio leverage and swap concentration.', historicalPrecedent: 'SEC v. Archegos Capital Management (2022)', maxPenaltyPotential: 'Criminal restitution & civil disgorgement exceeding $10 Billion' },
      { regulator: 'CFTC', ruleCode: 'Section 4s & Part 23', ruleTitle: 'Swap Data Recordkeeping and Reporting', statutorySummary: 'Mandatory timely reporting of OTC swap valuations to Swap Data Repositories (SDR).', historicalPrecedent: 'CFTC Order against Credit Suisse TRS reporting', maxPenaltyPotential: '$150M fine' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2021-03-22 14:15:00',
        thought: 'Evaluating synthetic derivative leverage against Tier-2 prime broker equity cushion.',
        action: 'Compute aggregate gross notional exposure and collateral coverage ratio.',
        toolInvoked: 'calculate_derivative_exposure()',
        scratchpad: {
          signalsDetected: ['Total Return Swap gross leverage > 8.5x capital', 'Concentrated single-issuer delta > 35% of free float', 'Margin deficit threshold breached'],
          evidenceReferences: ['TRS-NYC-8821', 'TRS-LDN-9912'],
          confidence: 0.96
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2021-03-22 14:16:10',
        thought: 'Scanning chat exchange for counterparty misrepresentation regarding multi-broker swap allocations.',
        action: 'NLP Intent Extraction on Bloomberg transcript.',
        toolInvoked: 'classify_promissory_deception()',
        scratchpad: {
          signalsDetected: ['Deceptive denial of multi-broker exposure', 'Contradicts internal clearing logs'],
          evidenceReferences: ['Bloomberg Chat #8821-CFO'],
          confidence: 0.91
        }
      },
      {
        agentId: 'RUTA-03',
        agentName: 'Regulatory Update Tracker',
        stepNumber: 3,
        timestamp: '2021-03-22 14:17:00',
        thought: 'Mapping exposure to SEC Rule 10b-5 and Dodd-Frank Swap Margin rules.',
        action: 'Query statutory knowledge graph for systemic counterparty risk mandates.',
        toolInvoked: 'query_statutory_precedents()',
        scratchpad: {
          signalsDetected: ['Section 10(b) Deceptive Swap Accumulation', 'CFTC Part 23 Capital & Margin Breach'],
          evidenceReferences: ['SEC Act 1934 Section 13(d)/10(b)'],
          confidence: 0.98
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-01-001',
        correlationId: 'CORR-ARCHEGOS-01',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2021-03-22 14:18:00',
        payload: { thesis: 'Critical synthetic leverage anomaly ($770M TRS concentration with <$80M cash buffer)', riskScore: 96, evidenceHashes: ['0x88ab12', '0x99cd34'], urgency: 'IMMEDIATE' }
      },
      {
        id: 'A2A-01-002',
        correlationId: 'CORR-ARCHEGOS-01',
        sender: 'CSA-02',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2021-03-22 14:18:30',
        payload: { thesis: 'CFO explicitly misrepresented fund leverage status across multiple prime clearing desks', riskScore: 92, evidenceHashes: ['0xbb4411'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 96,
      csaRiskScore: 92,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Full agent convergence: Quantitative leverage breach corroborated by NLP deception detection.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 95,
      confidenceInterval: [92, 98],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Market Manipulation / Concealed Synthetic Leverage Fraud',
      summaryNarrative: 'The institution identified an unhedged $770M synthetic equity swap concentration accumulating >35% economic float in VIAC/DISCA. Bloomberg chats corroborate intentional deception regarding cross-broker allocations. High risk of systemic counterparty default.',
      targetedEntities: ['Archegos Capital Management LP', 'Prime Broker Counterparties'],
      quantifiedExposure: '$770,000,000 Notional ($4.5B Market Downside Exposure)',
      recommendedActions: ['Immediate margin call acceleration', 'Freeze further TRS swap creation', 'File FinCEN Suspicious Activity Report (SAR) Form 111', 'Escalate to Chief Risk Officer & SEC Enforcement Division'],
      immutableSha256: '0xe7f9a12c8b419d8544e391cb09f022718a36c84f51e06d9b4b089c20a9a13d77'
    }
  },
  {
    id: 'scen-02',
    scenarioNumber: 2,
    title: 'Industry-Wide Off-Channel WhatsApp & Signal Sweep',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['CFTC', 'FINRA', 'FCA'],
    domain: 'Customer Communications',
    severity: 'CRITICAL',
    historicalCaseName: 'SEC & CFTC Recordkeeping Penalties against Wall Street Banks',
    enforcementYear: 2022,
    totalFinesImposed: '$2.8+ Billion across 25+ global Tier-1 & Tier-2 financial institutions',
    executiveSummary: 'Supervisors, managing directors, and trading desk heads systematically used unapproved messaging apps (WhatsApp, Signal, iMessage) on personal devices to negotiate deals, share pricing, and discuss client strategies without required retention.',
    failureMechanism: 'Failure of supervisory control systems (FINRA Rule 3110 / SEA Rule 17a-4) to surveil unauthorized shadow communication conduits.',
    howMultiAgentPrevents: 'CSA-02 flags off-channel deflection phrases in corporate emails/Bloomberg chats; RUTA-03 applies SEC 17a-4 strict retention mandates; RGAA-04 generates supervisory compliance notices.',
    tradingLogs: [
      { timestamp: '2022-04-14 10:15:22', orderId: 'ORD-FX-3341', instrument: 'EUR/USD Spot $50M', side: 'BUY', quantity: '$50,000,000', price: '1.0845', venue: 'Direct Dealer RFQ', traderId: 'DESK_HEAD_MD', desk: 'Macro FX Trading' }
    ],
    communicationLogs: [
      { timestamp: '2022-04-14 10:11:00', channel: 'Bloomberg Chat', sender: 'DESK_HEAD_MD', receiver: 'Client_HedgeFund_PM', messageText: 'Let us not discuss the allocation sizing here. Ping me on Signal or WhatsApp on my personal cell (+1-917-555-0192).' },
      { timestamp: '2022-04-14 10:13:40', channel: 'WhatsApp (Off-Channel)', sender: 'DESK_HEAD_MD', receiver: 'Client_HedgeFund_PM', messageText: 'Got the $50M done at 1.0845 before the ECB statement. Delete this chat after trade confirm.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: 'Section 17(a) & Rule 17a-4(b)(4)', ruleTitle: 'Books and Records Preservation of Communications', statutorySummary: 'Mandatory 3-year preservation of all communications relating to broker-dealer business.', historicalPrecedent: 'In re JPMorgan Securities LLC (SEC 2021)', maxPenaltyPotential: '$200M per institution' },
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 3110 & 4511', ruleTitle: 'Supervision & General Requirements for Books and Records', statutorySummary: 'Failure of supervisors to maintain system preventing unapproved communications.', historicalPrecedent: 'FINRA Sweep 2022', maxPenaltyPotential: '$50M fine + individual suspensions' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 1,
        timestamp: '2022-04-14 10:16:00',
        thought: 'Surveilling corporate Bloomberg chat for off-channel deflection triggers.',
        action: 'Regex and semantic vector match on channel migration idioms.',
        toolInvoked: 'detect_offchannel_migration()',
        scratchpad: {
          signalsDetected: ['Explicit mention of Signal/WhatsApp', 'Sharing personal mobile number', '"Delete this chat" instruction'],
          evidenceReferences: ['Bloomberg Chat #3341', 'WhatsApp Mobile MDM Dump'],
          confidence: 0.99
        }
      },
      {
        agentId: 'RUTA-03',
        agentName: 'Regulatory Update Tracker',
        stepNumber: 2,
        timestamp: '2022-04-14 10:16:45',
        thought: 'Correlating with SEC/CFTC 2022-2024 Off-Channel Sweep precedents.',
        action: 'Check statutory liability under Exchange Act Rule 17a-4.',
        toolInvoked: 'evaluate_supervisory_liability()',
        scratchpad: {
          signalsDetected: ['Unapproved communication conduit', 'Supervisory failure by Managing Director'],
          evidenceReferences: ['17 CFR § 240.17a-4'],
          confidence: 0.97
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-02-001',
        correlationId: 'CORR-OFFCHAN-02',
        sender: 'CSA-02',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2022-04-14 10:17:00',
        payload: { thesis: 'High-severity intentional evasion of recordkeeping laws by desk head', riskScore: 98, evidenceHashes: ['0xoff7721'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 40,
      csaRiskScore: 98,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'TMA observed normal execution volume, but CSA uncovered severe statutory books-and-records breach. RUTA precedence assigns immediate priority to regulatory preservation mandate.',
      resolutionMethod: 'REGULATORY_PRECEDENCE_OVERRIDE',
      compositeRiskScore: 94,
      confidenceInterval: [90, 97],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: false,
      suspiciousActivityType: 'Regulatory Books & Records Violation / Off-Channel Communications Evasion',
      summaryNarrative: 'A Managing Director on the Macro FX desk intentionally redirected deal pricing and execution discussions from corporate Bloomberg to personal WhatsApp/Signal, including instructions to delete messages.',
      targetedEntities: ['Macro FX Trading Desk Head', 'Client Hedge Fund PM'],
      quantifiedExposure: 'Potential $100M-$200M regulatory penalty from SEC/CFTC sweep',
      recommendedActions: ['Immediate mobile device forensic image capture', 'Issue formal disciplinary reprimand', 'Review all desk communications over prior 180 days', 'Report incident to Head of Supervisory Controls'],
      immutableSha256: '0x1a8f93e2b71940982c761dfa3002b8e3914a51e62c1149e909a8716b209d0124'
    }
  },
  {
    id: 'scen-03',
    scenarioNumber: 3,
    title: 'Navinder Sarao E-Mini S&P Flash Crash Spoofing',
    primaryRegulator: 'CFTC',
    secondaryRegulators: ['SEC', 'DOJ'],
    domain: 'Trading Operations',
    severity: 'CRITICAL',
    historicalCaseName: 'CFTC & DOJ v. Navinder Singh Sarao (2010 Flash Crash)',
    enforcementYear: 2015,
    totalFinesImposed: '$38 Million penalty + $12.8M forfeiture & Criminal Extradition',
    executiveSummary: 'Sarao used customized automated trading software to submit and rapidly cancel tens of thousands of large sell orders in E-mini S&P futures, creating artificial sell pressure (spoofing & layering) to drive down prices before executing profitable buy orders.',
    failureMechanism: 'High-frequency order cancellation rates were ignored because conventional batch surveillance only measured executed fills, failing to analyze microsecond order-to-trade depth distortion.',
    howMultiAgentPrevents: 'TMA-01 continuously monitors Order-to-Trade Ratios (OTR > 98%) and depth-of-book order cancellations within 50ms; RUTA-03 applies Dodd-Frank Anti-Spoofing Section 4c(a)(5).',
    tradingLogs: [
      { timestamp: '2010-05-06 14:41:00.102', orderId: 'SPOOF-001', instrument: 'E-Mini S&P 500 Futures', side: 'SELL', quantity: '2,500 contracts', price: '1,165.25', venue: 'CME Globex', traderId: 'TRADER_NS', desk: 'Algorithmic Prop' },
      { timestamp: '2010-05-06 14:41:00.145', orderId: 'SPOOF-001', instrument: 'E-Mini S&P 500 Futures', side: 'SELL', quantity: 'CANCEL 2,500 contracts', price: '1,165.25', venue: 'CME Globex', traderId: 'TRADER_NS', desk: 'Algorithmic Prop', flagNotes: 'Cancelled after 43ms' },
      { timestamp: '2010-05-06 14:41:00.150', orderId: 'REAL-BUY-01', instrument: 'E-Mini S&P 500 Futures', side: 'BUY', quantity: '500 contracts', price: '1,162.00', venue: 'CME Globex', traderId: 'TRADER_NS', desk: 'Algorithmic Prop', flagNotes: 'Filled at artificially depressed price' }
    ],
    communicationLogs: [
      { timestamp: '2010-05-06 14:35:00', channel: 'Email', sender: 'Trader_NS', receiver: 'Algo_Dev', messageText: 'The new order wiping module cancels before the book depth shifts. We are flashing 20% of the entire CME book without ever getting filled.' }
    ],
    applicableRules: [
      { regulator: 'CFTC', ruleCode: 'CEA Section 4c(a)(5)(C)', ruleTitle: 'Prohibition of Spoofing and Disruptive Trading Practices', statutorySummary: 'Bids or offers with the intent to cancel before execution.', historicalPrecedent: 'CFTC v. Navinder Sarao (2015)', maxPenaltyPotential: '$1M per violation + criminal wire fraud' },
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 5210 & 2010', ruleTitle: 'Publication of Transactions and Quotations', statutorySummary: 'Prohibits fictitious quotations or non-bona fide market orders.', historicalPrecedent: 'FINRA Spoofing Sanctions', maxPenaltyPotential: '$25M desk fine' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2010-05-06 14:42:00',
        thought: 'Analyzing microsecond CME order book cancel-to-fill velocity.',
        action: 'Execute order book layering detector.',
        toolInvoked: 'detect_spoofing_layering()',
        scratchpad: {
          signalsDetected: ['Order cancellation duration: 43ms', 'Cancel-to-fill ratio: 98.4%', 'Bid-ask imbalance artificially inflated by 35%'],
          evidenceReferences: ['SPOOF-001', 'REAL-BUY-01'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2010-05-06 14:42:30',
        thought: 'Scanning developer emails for algorithmic intent to manipulate book depth.',
        action: 'NLP keyword extraction on trading algo configuration chatter.',
        toolInvoked: 'analyze_algo_intent()',
        scratchpad: {
          signalsDetected: ['Explicit reference to "order wiping without getting filled"', 'Admission of flashing fake book depth'],
          evidenceReferences: ['Email to Algo Dev #100506'],
          confidence: 0.95
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-03-001',
        correlationId: 'CORR-SPOOF-03',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2010-05-06 14:43:00',
        payload: { thesis: 'Confirmed high-frequency spoofing pattern in E-mini S&P futures', riskScore: 99, evidenceHashes: ['0xsp00f99'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 99,
      csaRiskScore: 95,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Total consensus between market microstructure data and code documentation.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 98,
      confidenceInterval: [96, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Market Manipulation / High-Frequency Algorithmic Spoofing',
      summaryNarrative: 'Prop trader deployed an automated order wiping algorithm flashing 2,500 E-mini futures contracts with 43ms cancel times to depress the market and fill low-ball buy orders. Clear violation of CEA Section 4c(a)(5)(C).',
      targetedEntities: ['Navinder Singh Sarao', 'Nav Sarao Futures Ltd'],
      quantifiedExposure: '$38,000,000 Disgorgement / Potential Market Disruption Event',
      recommendedActions: ['Immediate algorithmic kill-switch trigger', 'Sever CME Globex trading gateway access', 'Transmit evidentiary package to CFTC & DOJ Fraud Section'],
      immutableSha256: '0x3c71a9b4d0811e5f8a923187b4119d8544e391cb09f022718a36c84f51e06d9b'
    }
  },
  {
    id: 'scen-04',
    scenarioNumber: 4,
    title: 'JPMorgan "London Whale" Synthetic Credit Mismarking',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['FCA', 'OCC', 'FRB'],
    domain: 'Trading Operations',
    severity: 'CRITICAL',
    historicalCaseName: 'In re JPMorgan Chase & Co. Synthetic Credit Portfolio Loss',
    enforcementYear: 2013,
    totalFinesImposed: '$920 Million in penalties across SEC, FCA, OCC, and Fed',
    executiveSummary: 'Traders in the Chief Investment Office (CIO) manipulated valuations of illiquid synthetic credit default swap index (CDX) tranches to hide mounting mark-to-market trading losses exceeding $6.2 Billion.',
    failureMechanism: 'Manual valuation overrides of derivative pricing models without independent price verification (IPV) or cross-checking against broker run sheets.',
    howMultiAgentPrevents: 'TMA-01 detects price-drift divergence between internal booked marks and consensus broker dealer run sheets; CSA-02 catches trader panic messages discussing "fudging the marks".',
    tradingLogs: [
      { timestamp: '2012-03-30 17:05:00', orderId: 'BOOK-MARK-99', instrument: 'CDX.NA.IG.9 10Y Tranche', side: 'SWAP', quantity: '$1,200,000,000 Notional', price: 'Booked Mark: 104.50 (Market Composite: 98.20)', venue: 'Internal Ledger', traderId: 'TRADER_BKS', desk: 'Chief Investment Office (CIO)' }
    ],
    communicationLogs: [
      { timestamp: '2012-03-30 17:15:00', channel: 'Bloomberg Chat', sender: 'Trader_BKS', receiver: 'Trader_Javier', messageText: 'If we mark this to the broker mid we show a $250M PnL hit today alone. I am going to mark it at the offer side to smooth the month-end number.' },
      { timestamp: '2012-03-30 17:18:20', channel: 'Bloomberg Chat', sender: 'Trader_Javier', receiver: 'Trader_BKS', messageText: 'Management will freak out if the VaR breach triggers an OCC audit. Just hold the marks until next week.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: 'Section 13(a) & Rule 13a-15', ruleTitle: 'Internal Accounting Controls and Books & Records', statutorySummary: 'Falsification of financial records and deficient internal valuation controls.', historicalPrecedent: 'SEC Enforcement Order JPMC (2013)', maxPenaltyPotential: '$200M civil penalty' },
      { regulator: 'FCA', ruleCode: 'FCA Principle 2 & Principle 3', ruleTitle: 'Skill, Care and Diligence & Management and Control', statutorySummary: 'Failure to control high-risk proprietary derivative positions.', historicalPrecedent: 'FCA Final Notice £137.6M penalty', maxPenaltyPotential: '£150M' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2012-03-30 17:20:00',
        thought: 'Comparing end-of-day booked credit derivative marks against independent consensus feeds.',
        action: 'Calculate independent valuation divergence score.',
        toolInvoked: 'verify_independent_price_marks()',
        scratchpad: {
          signalsDetected: ['6.3 point divergence between booked mark (104.50) and broker composite (98.20)', 'Total unrecorded PnL variance: -$75.6 Million'],
          evidenceReferences: ['BOOK-MARK-99', 'Markit Consensus Feed'],
          confidence: 0.97
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2012-03-30 17:21:00',
        thought: 'Analyzing trader chats for intentional mismarking discussions.',
        action: 'NLP sentiment and intent extraction on month-end valuation discussions.',
        toolInvoked: 'scan_valuation_mismarking_intent()',
        scratchpad: {
          signalsDetected: ['Explicit agreement to "smooth the month-end number"', 'Intentional suppression of VaR breach from OCC regulators'],
          evidenceReferences: ['Bloomberg Chat #BKS-Javier'],
          confidence: 0.98
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-04-001',
        correlationId: 'CORR-WHALE-04',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2012-03-30 17:22:00',
        payload: { thesis: 'Severe synthetic credit mismarking with >$75M single-day divergence', riskScore: 97, evidenceHashes: ['0xmark881'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 97,
      csaRiskScore: 98,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Quantitative price mismarking directly confirmed by culpable admissions in trader Bloomberg transcripts.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 97,
      confidenceInterval: [95, 99],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Books and Records Falsification / Intentional Derivative Mismarking',
      summaryNarrative: 'CIO credit desk traders systematically recorded artificial marks on CDX index tranches to avoid booking $250M+ month-end PnL losses and conceal internal VaR limit breaches from regulators.',
      targetedEntities: ['CIO Synthetic Credit Desk', 'Lead Derivative Traders'],
      quantifiedExposure: '$6.2 Billion Total Potential Portfolio Losses',
      recommendedActions: ['Trigger mandatory independent price verification (IPV)', 'Freeze trader authorization on CIO derivative books', 'Submit formal disclosure to OCC and Federal Reserve Bank'],
      immutableSha256: '0x9918a24c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13d88'
    }
  },
  {
    id: 'scen-05',
    scenarioNumber: 5,
    title: 'Goldman Sachs 1MDB Sovereign Wealth Bribery & FCPA',
    primaryRegulator: 'DOJ',
    secondaryRegulators: ['SEC', 'MAS', 'FCA'],
    domain: 'Anti-Money Laundering (AML)',
    severity: 'CRITICAL',
    historicalCaseName: 'U.S. v. The Goldman Sachs Group, Inc. (1MDB Bond Deals)',
    enforcementYear: 2020,
    totalFinesImposed: '$2.9 Billion FCPA Settlement + $5 Billion global multi-agency penalties',
    executiveSummary: 'Senior investment bankers conspired to pay $1.6+ Billion in bribes to high-ranking officials in Malaysia and Abu Dhabi to secure $6.5 Billion in lucrative bond underwriting mandates for 1MDB, laundering bond proceeds through offshore shell accounts.',
    failureMechanism: 'Compliance committee red flags regarding third-party intermediaries (Jho Low) were overridden by investment banking deal sponsors seeking $600M in fees.',
    howMultiAgentPrevents: 'TMA-01 tracks SWIFT wire splits to opaque BVI entities immediately following bond settlement; CSA-02 flags unvetted intermediary communications; RUTA-03 enforces FCPA and Bank Secrecy Act statutory hard-stops.',
    tradingLogs: [
      { timestamp: '2012-05-21 11:00:00', orderId: 'BOND-1MDB-01', instrument: '1MDB Global Energy 10Y $1.75B 5.99%', side: 'SWAP', quantity: '$1,750,000,000 Underwriting', price: '100.00', venue: 'Private Placement', traderId: 'IB_BANKER_TL', desk: 'Southeast Asia Investment Banking' },
      { timestamp: '2012-05-22 09:30:15', orderId: 'WIRE-BVI-901', instrument: 'SWIFT MT103 Fedwire', side: 'SELL', quantity: '$576,943,490', price: 'USD', venue: 'Aabar Investments PJS Ltd (BVI Shell)', traderId: 'SETTLE_DESK', desk: 'Escrow Settlements', flagNotes: 'Routed within 24h of bond issuance' }
    ],
    communicationLogs: [
      { timestamp: '2012-05-18 16:45:00', channel: 'Email', sender: 'Banker_TL', receiver: 'Partner_RN', messageText: 'We need to keep JL [Jho Low] out of the formal compliance committee deck. Just reference him as a high-net-worth introducer. If compliance does full KYC on his BVI entities, this deal dies.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: '15 U.S.C. § 78dd-1', ruleTitle: 'Foreign Corrupt Practices Act (FCPA) - Anti-Bribery Provisions', statutorySummary: 'Prohibits corrupt payments to foreign officials to obtain or retain business.', historicalPrecedent: 'DOJ/SEC 1MDB DPA (2020)', maxPenaltyPotential: '$2.9 Billion criminal penalty' },
      { regulator: 'FinCEN', ruleCode: '31 U.S.C. § 5318(h)', ruleTitle: 'Anti-Money Laundering Program Requirements', statutorySummary: 'Mandatory enhanced due diligence on Politically Exposed Persons (PEPs).', historicalPrecedent: 'FinCEN AML Sanctions', maxPenaltyPotential: 'Banking charter revocation' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2012-05-22 09:40:00',
        thought: 'Surveilling post-issuance wire disbursement flow for high-risk offshore shell transfers.',
        action: 'Trace bond proceeds dispersal graph.',
        toolInvoked: 'trace_wire_settlement_topology()',
        scratchpad: {
          signalsDetected: ['$576.9M transferred within 24 hours of closing to BVI entity (Aabar BVI)', 'Entity name mimics authentic Abu Dhabi sovereign fund but lacks regulatory registration'],
          evidenceReferences: ['WIRE-BVI-901', 'SWIFT MT103'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2012-05-22 09:41:00',
        thought: 'Scanning executive emails for intentional omission of high-risk PEP intermediaries.',
        action: 'NLP KYC evasion extraction on deal team communications.',
        toolInvoked: 'detect_kyc_evasion_intent()',
        scratchpad: {
          signalsDetected: ['Explicit instruction to hide Jho Low from compliance deck', 'Intentional circumvention of PEP due diligence controls'],
          evidenceReferences: ['Email Banker_TL to Partner_RN'],
          confidence: 0.99
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-05-001',
        correlationId: 'CORR-1MDB-05',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2012-05-22 09:42:00',
        payload: { thesis: 'Massive $576M illicit fund diversion to unverified BVI entity following sovereign bond issuance', riskScore: 100, evidenceHashes: ['0x1mdb999'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 100,
      csaRiskScore: 99,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Overwhelming confluence of FCPA bribery indicators and fraudulent shell wire diversion.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 100,
      confidenceInterval: [99, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'FCPA Foreign Bribery / Sovereign Wealth Fund Embezzlement & AML',
      summaryNarrative: 'Immediately following the settlement of a $1.75B 1MDB bond offering, $576.9M was wired to an unverified BVI shell company. Email surveillance proves intentional concealment of intermediary Jho Low from the compliance committee.',
      targetedEntities: ['Southeast Asia Deal Team Bankers', 'Aabar Investments PJS Ltd (BVI)', 'Low Taek Jho'],
      quantifiedExposure: '$1,750,000,000 Bond Issue ($2.9B FCPA Penalty Exposure)',
      recommendedActions: ['Immediate freeze on all pending settlement disbursements', 'Initiate emergency referral to DOJ FCPA Unit & SEC Enforcement', 'Suspend all deal team personnel involved in compliance concealment'],
      immutableSha256: '0x448a912e8b419d8544e391cb09f022718a36c84f51e06d9b4b089c20a9a13e99'
    }
  },
  {
    id: 'scen-06',
    scenarioNumber: 6,
    title: 'BNP Paribas / Standard Chartered OFAC SWIFT Wire Stripping',
    primaryRegulator: 'OFAC',
    secondaryRegulators: ['DOJ', 'DFS', 'Fed'],
    domain: 'Anti-Money Laundering (AML)',
    severity: 'CRITICAL',
    historicalCaseName: 'United States v. BNP Paribas S.A. (Sanctions Evasion)',
    enforcementYear: 2014,
    totalFinesImposed: '$8.9 Billion in criminal penalties & 1-year US Dollar clearing suspension',
    executiveSummary: 'Bank systematically stripped identifying information (names, addresses, BIC codes) from SWIFT MT103/MT202 payment messages involving sanctioned Sudanese, Iranian, and Cuban entities to route USD clearings through New York banks undetected.',
    failureMechanism: 'Automated payment gateways were intentionally re-configured with regex filtering scripts that stripped country codes from wire field 50 (Ordering Customer) and field 59 (Beneficiary).',
    howMultiAgentPrevents: 'TMA-01 detects non-compliant SWIFT MT103 schema structures and missing mandatory ISO 20022/OFAC tags; CSA-02 catches operational memos discussing "clearing without US filters".',
    tradingLogs: [
      { timestamp: '2013-11-04 08:20:10', orderId: 'SWIFT-KHARTOUM-01', instrument: 'SWIFT MT103 USD Wire', side: 'SELL', quantity: '$42,500,000', price: 'USD', venue: 'NY Clearing Gateway', traderId: 'WIRE_OPS_PARIS', desk: 'Global Trade Finance', flagNotes: 'Field 50 stripped: "Bank of Khartoum" removed' },
      { timestamp: '2013-11-04 08:21:45', orderId: 'SWIFT-REG-02', instrument: 'SWIFT MT202 Cover Wire', side: 'BUY', quantity: '$42,500,000', price: 'USD', venue: 'US Correspondent Bank', traderId: 'WIRE_OPS_PARIS', desk: 'Global Trade Finance', flagNotes: 'Processed with generic regional code' }
    ],
    communicationLogs: [
      { timestamp: '2013-11-03 15:30:00', channel: 'Email', sender: 'Ops_Supervisor_Geneva', receiver: 'NY_Clearing_Liaison', messageText: 'Ensure the Sudanese agricultural export payments are routed via the satellite Paris account with the MT103 routing stripped of SD country identifiers before hitting Fedwire.' }
    ],
    applicableRules: [
      { regulator: 'OFAC', ruleCode: '31 C.F.R. Parts 538, 560, 515', ruleTitle: 'Sudanese, Iranian, and Cuban Sanctions Regulations', statutorySummary: 'Prohibits processing of transactions through US financial system for sanctioned states.', historicalPrecedent: 'US v. BNP Paribas (2014)', maxPenaltyPotential: '$8.97 Billion + Criminal Guilty Plea' },
      { regulator: 'FinCEN', ruleCode: '31 U.S.C. § 5324', ruleTitle: 'Structuring and Falsification of Financial Records', statutorySummary: 'Prohibits concealing origin of wire transfers to evade currency reporting.', historicalPrecedent: 'Standard Chartered OFAC Action ($1.1B)', maxPenaltyPotential: '$1.1 Billion' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2013-11-04 08:22:00',
        thought: 'Validating SWIFT MT103 payload integrity and OFAC SDN entity matching.',
        action: 'Execute fuzzy name matching and SWIFT field anomaly detector.',
        toolInvoked: 'inspect_swift_sanctions_fields()',
        scratchpad: {
          signalsDetected: ['SWIFT Field 50 missing mandatory originating bank identifier', 'Nested correspondent routing pattern matching historical wire stripping heuristic'],
          evidenceReferences: ['SWIFT-KHARTOUM-01', 'MT103 Schema Validation'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2013-11-04 08:23:00',
        thought: 'Scanning wire operations emails for deliberate sanctions filter evasion instructions.',
        action: 'NLP sanctions evasion intent classifier.',
        toolInvoked: 'scan_sanctions_evasion_intent()',
        scratchpad: {
          signalsDetected: ['Explicit instruction to "strip SD country identifiers"', 'Deliberate routing through satellite intermediary to evade Fedwire filters'],
          evidenceReferences: ['Email Ops_Supervisor_Geneva #131103'],
          confidence: 0.99
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-06-001',
        correlationId: 'CORR-OFAC-06',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2013-11-04 08:24:00',
        payload: { thesis: 'Criminal OFAC sanctions evasion via deliberate SWIFT MT103 wire stripping', riskScore: 100, evidenceHashes: ['0xofac888'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 100,
      csaRiskScore: 99,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Conclusive evidence of programmatic sanctions evasion and deliberate falsification of US dollar wire clearings.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 100,
      confidenceInterval: [99, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'OFAC Sanctions Evasion / SWIFT Wire Stripping & Wire Fraud',
      summaryNarrative: 'Operations staff manipulated SWIFT MT103 message fields to remove originating entity names (Bank of Khartoum) before routing $42.5M in USD payments through New York clearing banks in violation of US economic sanctions.',
      targetedEntities: ['Wire Operations Unit Paris/Geneva', 'Bank of Khartoum'],
      quantifiedExposure: '$42,500,000 Wire ($8.9B Global Regulatory Liability)',
      recommendedActions: ['Immediate block and freeze of wire funds under OFAC blocking procedures', 'Disable automated SWIFT field modification scripts', 'Submit emergency disclosure to US Treasury OFAC and NY DFS'],
      immutableSha256: '0x8821a7c09b419d8544e391cb09f022718a36c84f51e06d9b4b089c20a9a13f11'
    }
  },
  {
    id: 'scen-07',
    scenarioNumber: 7,
    title: 'Galleon Group & Raj Rajaratnam Insider Trading Ring',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['DOJ', 'FINRA'],
    domain: 'Trading Operations',
    severity: 'CRITICAL',
    historicalCaseName: 'SEC v. Raj Rajaratnam and Galleon Management, LP',
    enforcementYear: 2011,
    totalFinesImposed: '$156.6 Million in SEC penalties & 11-year Federal Prison sentence',
    executiveSummary: 'Billionaire hedge fund manager operated a widespread insider trading conspiracy receiving confidential pre-earnings leaks, M&A deal terms, and semiconductor shipment forecasts from corporate insiders at Goldman Sachs, Intel, and McKinsey.',
    failureMechanism: 'Lack of correlation between expert network consultations, private off-exchange call metadata, and aggressive pre-announcement equity option accumulations.',
    howMultiAgentPrevents: 'TMA-01 flags abnormal option buying volume (500%+ above 30-day average) 48h prior to earnings; CSA-02 uncovers confidential corporate guidance discussion; RUTA-03 establishes SEC Rule 10b5-1 breach.',
    tradingLogs: [
      { timestamp: '2008-09-23 15:45:10', orderId: 'OPT-GS-9901', instrument: 'GS Oct 125 Call Options', side: 'BUY', quantity: '5,000 contracts ($12.5M Notional)', price: '$4.20', venue: 'CBOE', traderId: 'PM_RAJ', desk: 'Technology & Special Situations', flagNotes: 'Purchased 15 minutes before Buffett $5B GS investment announcement' }
    ],
    communicationLogs: [
      { timestamp: '2008-09-23 15:35:00', channel: 'Voice Transcript', sender: 'Board_Member_Rajat', receiver: 'PM_RAJ', messageText: 'The board just approved a $5 Billion preferred stock investment from Warren Buffett. It will cross the tape right after the 4pm bell. Load up.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: 'Section 10(b), Rule 10b-5 & Rule 14e-3', ruleTitle: 'Insider Trading & Misappropriation Theory', statutorySummary: 'Trading on the basis of material non-public information obtained in breach of fiduciary duty.', historicalPrecedent: 'SEC v. Rajaratnam (2011)', maxPenaltyPotential: 'Treble damages + Criminal forfeiture' },
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 2010', ruleTitle: 'Standards of Commercial Honor and Principles of Trade', statutorySummary: 'Prohibits dishonest and unfair trading conduct.', historicalPrecedent: 'FINRA Insider Trading Referrals', maxPenaltyPotential: '$20M fine' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2008-09-23 15:46:00',
        thought: 'Detecting out-of-the-money call option spike immediately prior to market close.',
        action: 'Execute pre-announcement run-up analyzer.',
        toolInvoked: 'detect_mnpi_runup()',
        scratchpad: {
          signalsDetected: ['Option volume 840% above 20-day historical baseline', 'Delta exposure accumulated 15 minutes before major M&A press release', 'Zero prior trading in this contract strike'],
          evidenceReferences: ['OPT-GS-9901', 'CBOE Order Log'],
          confidence: 0.98
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2008-09-23 15:47:00',
        thought: 'Processing wiretap/transcript for explicit MNPI tipping from corporate board insider.',
        action: 'NLP fiduciary duty breach and MNPI extraction.',
        toolInvoked: 'extract_mnpi_tipping()',
        scratchpad: {
          signalsDetected: ['Explicit disclosure of confidential board approval', 'Advance notice of $5B Berkshire Hathaway investment', 'Clear instruction to "load up"'],
          evidenceReferences: ['Voice Audio Transcript #GS-0923'],
          confidence: 0.99
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-07-001',
        correlationId: 'CORR-INSIDER-07',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2008-09-23 15:48:00',
        payload: { thesis: 'Blatant insider trading on board-level MNPI ahead of public announcement', riskScore: 100, evidenceHashes: ['0xmnpi777'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 98,
      csaRiskScore: 99,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Flawless evidentiary alignment between timing of out-of-the-money option purchases and corporate board phone transcripts.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 99,
      confidenceInterval: [98, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Securities Fraud / Material Non-Public Information (MNPI) Insider Trading',
      summaryNarrative: 'Portfolio manager executed $12.5M in short-dated call options 15 minutes prior to the public announcement of a $5B capital injection, following direct telephonic tipping from a corporate board director.',
      targetedEntities: ['Galleon Management LP', 'Rajat Gupta (Board Member)', 'Raj Rajaratnam'],
      quantifiedExposure: '$156,600,000 Total Illicit Profit & Disgorgement Liability',
      recommendedActions: ['Immediate trade hold and profits escrow', 'Issue Section 8210 doc preservation notice', 'Transmit expedited criminal referral to SEC Division of Enforcement & US Attorney SDNY'],
      immutableSha256: '0x17c9a42e8b419d8544e391cb09f022718a36c84f51e06d9b4b089c20a9a13a44'
    }
  },
  {
    id: 'scen-08',
    scenarioNumber: 8,
    title: 'FCA & CFTC LIBOR / EURIBOR Rate Rigging Cartel',
    primaryRegulator: 'FCA',
    secondaryRegulators: ['CFTC', 'DOJ', 'FINMA'],
    domain: 'Market Conduct',
    severity: 'CRITICAL',
    historicalCaseName: 'In re Barclays, UBS, RBS, and Deutsche Bank LIBOR Submissions',
    enforcementYear: 2012,
    totalFinesImposed: '$9+ Billion globally across multi-jurisdictional enforcement bodies',
    executiveSummary: 'Derivatives traders colluded across rival investment banks and coordinated with internal rate submitters to artificially skew daily LIBOR/EURIBOR fixings to benefit their proprietary interest rate swap and futures positions.',
    failureMechanism: 'Submitters treated interbank benchmark submissions as commercial profit drivers rather than objective borrowing cost assessments; absence of NLP surveillance on multi-bank chat rooms.',
    howMultiAgentPrevents: 'CSA-02 monitors multi-bank inter-dealer chat rooms for rate-fixing requests ("low 3-month libor please, will buy you a coffee"); TMA-01 compares benchmark submissions against actual interbank deposit funding trades.',
    tradingLogs: [
      { timestamp: '2008-08-15 10:45:00', orderId: 'RATE-FIX-SUB', instrument: '3-Month USD LIBOR Submission', side: 'OPTION', quantity: '2.80% (Actual funding cost: 2.92%)', price: '2.80%', venue: 'BBA Submission Portal', traderId: 'SUBMITTER_BARC', desk: 'Money Markets & ALM' }
    ],
    communicationLogs: [
      { timestamp: '2008-08-15 10:30:00', channel: 'Bloomberg Chat', sender: 'DeskHead_Derivatives', receiver: 'Submitter_Barc', messageText: 'Dude, if you can keep 3m Libor down today around 2.80, it will save our book a cool 4 million. Always be grateful, coffee or beers on me next week.' },
      { timestamp: '2008-08-15 10:32:15', channel: 'Bloomberg Chat', sender: 'Submitter_Barc', receiver: 'DeskHead_Derivatives', messageText: 'Done mate. Just for you, putting in 2.80 even though brokers are quoting 2.92.' }
    ],
    applicableRules: [
      { regulator: 'FCA', ruleCode: 'FCA Principle 5 & MAR Article 12', ruleTitle: 'Market Conduct & Benchmark Manipulation', statutorySummary: 'Prohibits manipulating benchmark calculations or submitting false or misleading inputs.', historicalPrecedent: 'FCA Barclays LIBOR Final Notice (£290M)', maxPenaltyPotential: '£500M per bank' },
      { regulator: 'CFTC', ruleCode: 'CEA Section 9(a)(2)', ruleTitle: 'Manipulation of Commodity & Benchmark Prices', statutorySummary: 'Felony prohibition on transmitting false benchmark market reports.', historicalPrecedent: 'CFTC UBS LIBOR Order ($700M)', maxPenaltyPotential: '$1 Billion+' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 1,
        timestamp: '2008-08-15 10:35:00',
        thought: 'Surveilling money market chat rooms for benchmark rate submission collusion.',
        action: 'NLP benchmark collusion semantic parser.',
        toolInvoked: 'detect_benchmark_collusion()',
        scratchpad: {
          signalsDetected: ['Explicit request to alter 3m LIBOR rate for book PnL', 'Submitter acknowledgment: "putting in 2.80 even though brokers quote 2.92"', 'Quid-pro-quo inducement ("coffee or beers on me")'],
          evidenceReferences: ['Bloomberg Chat #LIBOR-882'],
          confidence: 0.99
        }
      },
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 2,
        timestamp: '2008-08-15 10:46:00',
        thought: 'Comparing rate submission against underlying cash interbank deposit transactions.',
        action: 'Compute benchmark submission spread anomaly.',
        toolInvoked: 'compare_benchmark_submission_spread()',
        scratchpad: {
          signalsDetected: ['Submitted rate (2.80%) sits 12 bps below actual interbank funding trades (2.92%)', 'Substantial derivative book delta benefiting directly from lower fix'],
          evidenceReferences: ['RATE-FIX-SUB', 'Overnight Funding Trades'],
          confidence: 0.97
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-08-001',
        correlationId: 'CORR-LIBOR-08',
        sender: 'CSA-02',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2008-08-15 10:48:00',
        payload: { thesis: 'Corrupt manipulation of global financial benchmark to benefit internal derivative book', riskScore: 100, evidenceHashes: ['0xlibor999'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 97,
      csaRiskScore: 99,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Total alignment between quantitative submission divergence and explicit collusion transcripts.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 99,
      confidenceInterval: [98, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Benchmark Rigging / Market Abuse Regulation (MAR) Violation',
      summaryNarrative: 'Internal rate submitter agreed to submit an artificially low 3-Month USD LIBOR rate of 2.80% (12 bps below actual funding market quotes) upon explicit request from a derivatives desk trader seeking to protect a $4M PnL position.',
      targetedEntities: ['Money Markets Submissions Desk', 'Interest Rate Derivatives Trading Desk'],
      quantifiedExposure: '$9+ Billion Global Financial Benchmark Systemic Impact',
      recommendedActions: ['Immediate suspension of rate submitter authorization', 'Segregate submitters from trading desks (Chinese Wall)', 'Notify FCA Benchmark Oversight and CFTC Enforcement'],
      immutableSha256: '0x2291a84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13b55'
    }
  },
  {
    id: 'scen-09',
    scenarioNumber: 9,
    title: 'FINRA Rule 2010 Wash Trading & Marking the Close',
    primaryRegulator: 'FINRA',
    secondaryRegulators: ['SEC'],
    domain: 'Trading Operations',
    severity: 'HIGH',
    historicalCaseName: 'FINRA Disciplinary Action against Algorithmic Market Makers',
    enforcementYear: 2021,
    totalFinesImposed: '$14.5 Million in fines and customer restitution',
    executiveSummary: 'An automated high-frequency proprietary trading desk generated pre-arranged wash trades and executed rapid buy orders at 15:59:58 (Marking the Close) in thinly traded micro-cap equities to artificially push up closing prices and inflate monthly collateral evaluations.',
    failureMechanism: 'Internal surveillance system treated separate accounts under the same beneficial owner as independent counterparties, failing to detect zero-economic-risk wash executions.',
    howMultiAgentPrevents: 'TMA-01 performs beneficial ownership graph traversal across executing accounts to flag matching buy/sell orders without economic change; RUTA-03 correlates with FINRA Rule 5210.',
    tradingLogs: [
      { timestamp: '2021-06-30 15:59:58.112', orderId: 'WASH-BUY-101', instrument: 'TICKER: ACME (Micro-Cap)', side: 'BUY', quantity: '50,000 shares', price: '$14.80 (NBBO: $14.10)', venue: 'IEX', traderId: 'ALGO_BOT_A', desk: 'Prop Equities' },
      { timestamp: '2021-06-30 15:59:58.114', orderId: 'WASH-SELL-101', instrument: 'TICKER: ACME (Micro-Cap)', side: 'SELL', quantity: '50,000 shares', price: '$14.80', venue: 'IEX', traderId: 'ALGO_BOT_B', desk: 'Prop Equities (Shared Master Account)', flagNotes: 'Identical beneficial owner: zero economic risk' }
    ],
    communicationLogs: [
      { timestamp: '2021-06-30 15:50:00', channel: 'Symphony', sender: 'Algo_Trader_Jake', receiver: 'Risk_Officer_Dan', messageText: 'ACME mark needs to close at or above $14.75 today so we avoid a 20% margin haircut on the inventory holding overnight.' }
    ],
    applicableRules: [
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 5210 & 6140', ruleTitle: 'Publication of Transactions & Prohibition of Other Manipulations', statutorySummary: 'Prohibits transactions that involve no change in beneficial ownership (wash sales) or artificial price painting.', historicalPrecedent: 'FINRA Letter of Acceptance, Waiver & Consent (AWC)', maxPenaltyPotential: '$15M penalty + license cancellation' },
      { regulator: 'SEC', ruleCode: 'Section 9(a)(1) Exchange Act', ruleTitle: 'Prohibition Against Manipulation of Security Prices', statutorySummary: 'Creating false or misleading appearance of active trading.', historicalPrecedent: 'SEC v. Lek Securities', maxPenaltyPotential: '$20M disgorgement' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2021-06-30 16:00:05',
        thought: 'Checking closing second trade matching for common ultimate beneficial ownership.',
        action: 'Beneficial ownership graph resolution on matching trades.',
        toolInvoked: 'detect_wash_trades()',
        scratchpad: {
          signalsDetected: ['Identical order timestamp (2ms difference)', '100% matched volume and price 5% above prevailing NBBO', 'Common master account entity (zero economic risk)'],
          evidenceReferences: ['WASH-BUY-101', 'WASH-SELL-101'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2021-06-30 16:01:00',
        thought: 'Analyzing chat logs for marking-the-close motivation.',
        action: 'NLP margin evasion motive classification.',
        toolInvoked: 'detect_marking_the_close_intent()',
        scratchpad: {
          signalsDetected: ['Explicit motivation to paint price above $14.75 to evade margin haircut'],
          evidenceReferences: ['Symphony Chat Jake-Dan #210630'],
          confidence: 0.96
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-09-001',
        correlationId: 'CORR-WASH-09',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2021-06-30 16:02:00',
        payload: { thesis: 'Pre-arranged wash trade and marking the close in ACME stock to evade margin collateral haircut', riskScore: 96, evidenceHashes: ['0xwash777'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 99,
      csaRiskScore: 96,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Clear simultaneous match of wash trading execution and recorded motivation to avoid collateral margin haircuts.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 98,
      confidenceInterval: [95, 99],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Market Manipulation / Wash Trading & Marking the Close',
      summaryNarrative: 'At 15:59:58 on quarter-end, an algo desk executed matched wash orders of 50,000 shares at $14.80 between two sub-accounts with identical beneficial ownership, pushing the closing price up 5% to manipulate overnight margin evaluations.',
      targetedEntities: ['Proprietary Algorithmic Equities Desk', 'Sub-Account Master Owner'],
      quantifiedExposure: '$740,000 Fictitious Volume ($15M Regulatory Fine Risk)',
      recommendedActions: ['Disable sub-account cross-matching routing permissions', 'Adjust official closing inventory mark to $14.10 NBBO', 'File FINRA Rule 5210 formal disclosure notice'],
      immutableSha256: '0x3391a94c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13c66'
    }
  },
  {
    id: 'scen-10',
    scenarioNumber: 10,
    title: 'Predatory Subprime Lending & Disguised APR Fraud',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['FinCEN', 'PRA'],
    domain: 'Lending Activities',
    severity: 'HIGH',
    historicalCaseName: 'CFPB & FTC Enforcement on Deceptive Consumer & Auto Loan Financing',
    enforcementYear: 2023,
    totalFinesImposed: '$48 Million in penalties & consumer loan restitution',
    executiveSummary: 'Retail lending origination units systematically packed mandatory ancillary add-on fees (gap insurance, service contracts) into auto and commercial loans while disguising true effective Annual Percentage Rates (APR) to vulnerable borrowers.',
    failureMechanism: 'Loan origination software allowed loan officers to toggle mandatory fee checkboxes as "optional" on internal compliance logs while locking them as non-negotiable on consumer contracts.',
    howMultiAgentPrevents: 'TMA-01 compares disclosed Truth-in-Lending (TILA) APR calculations against actual amortization schedule cash flows; CSA-02 catches loan officer sales training encouraging deceptive fee bundling.',
    tradingLogs: [
      { timestamp: '2023-03-15 14:10:00', orderId: 'LOAN-AUTO-4921', instrument: 'Retail Installment Loan $35,000', side: 'BUY', quantity: '$35,000 Principal + $6,200 Add-On Fees', price: 'Disclosed APR: 6.99% | Effective APR: 14.82%', venue: 'Retail Lending Portal', traderId: 'LOAN_OFFICER_MK', desk: 'Consumer & Auto Lending', flagNotes: 'Disclosed APR omits mandatory bundled warranty fees' }
    ],
    communicationLogs: [
      { timestamp: '2023-03-15 11:20:00', channel: 'Email', sender: 'Branch_Sales_Manager', receiver: 'Loan_Officers_Team', messageText: 'Do not quote the total price with the $6k warranty itemized. Just tell them their monthly payment is $640. If they ask about the APR, point to the 6.99% promo rate on page 1.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: '15 U.S.C. § 1601 (TILA) & CFPB Reg Z', ruleTitle: 'Truth in Lending Act (TILA) Disclosures', statutorySummary: 'Mandates accurate disclosure of finance charges and annual percentage rates.', historicalPrecedent: 'CFPB Consumer Auto Loan Enforcement', maxPenaltyPotential: '$50M civil restitution' },
      { regulator: 'FinCEN', ruleCode: '12 U.S.C. § 5536 (UDAAP)', ruleTitle: 'Unfair, Deceptive, or Abusive Acts or Practices', statutorySummary: 'Prohibits misleading consumers regarding material costs of credit.', historicalPrecedent: 'FTC v. Auto Dealership & Finance Networks', maxPenaltyPotential: '$25M fine' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2023-03-15 14:15:00',
        thought: 'Recalculating effective loan APR against total scheduled consumer cash flows.',
        action: 'Execute TILA Reg Z finance charge audit engine.',
        toolInvoked: 'audit_tila_apr_discrepancy()',
        scratchpad: {
          signalsDetected: ['Effective APR (14.82%) exceeds stated disclosed APR (6.99%) by 783 bps', 'Mandatory $6,200 add-on product excluded from finance charge numerator'],
          evidenceReferences: ['LOAN-AUTO-4921', 'Amortization Cashflow Schedule'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2023-03-15 14:16:00',
        thought: 'Scanning loan officer sales emails for deceptive consumer packaging directives.',
        action: 'NLP predatory lending and UDAAP intent classifier.',
        toolInvoked: 'detect_udaap_deception()',
        scratchpad: {
          signalsDetected: ['Management directive to conceal itemized fee breakdown', 'Instruction to deceive borrowers regarding effective finance rate'],
          evidenceReferences: ['Email Branch_Sales_Manager #230315'],
          confidence: 0.98
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-10-001',
        correlationId: 'CORR-LEND-10',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2023-03-15 14:17:00',
        payload: { thesis: 'Severe Truth-in-Lending APR miscalculation and UDAAP consumer deception across retail branch', riskScore: 95, evidenceHashes: ['0xloan444'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 99,
      csaRiskScore: 98,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Mathematical confirmation of APR under-disclosure supported by supervisory sales guidance emails.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 97,
      confidenceInterval: [94, 99],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: false,
      suspiciousActivityType: 'Consumer Lending Fraud / TILA & UDAAP Deceptive APR Practices',
      summaryNarrative: 'Retail lending branch systematically misrepresented effective APR rates (disclosing 6.99% instead of actual 14.82%) by packing $6,200 in disguised mandatory ancillary fees into installment contracts.',
      targetedEntities: ['Retail Consumer Lending Branch', 'Branch Sales Management'],
      quantifiedExposure: '$48,000,000 Potential Restitution & Civil Money Penalties',
      recommendedActions: ['Halt origination of bundled add-on loan contracts immediately', 'Conduct retrospective audit of all 2022-2023 consumer installment files', 'Remediate affected borrowers with revised TILA disclosures and fee refunds'],
      immutableSha256: '0x4491b84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13d77'
    }
  }
];
