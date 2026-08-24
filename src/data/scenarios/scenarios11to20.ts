import { ComplianceScenario } from '../../types/compliance';

export const SCENARIOS_11_TO_20: ComplianceScenario[] = [
  {
    id: 'scen-11',
    scenarioNumber: 11,
    title: 'Crypto Asset Layering & Tornado Cash Mixing via Unregistered MSB',
    primaryRegulator: 'OFAC',
    secondaryRegulators: ['FinCEN', 'DOJ', 'SEC'],
    domain: 'Anti-Money Laundering (AML)',
    severity: 'CRITICAL',
    historicalCaseName: 'OFAC Sanctions against Tornado Cash & FinCEN Action v. Bitzlato',
    enforcementYear: 2022,
    totalFinesImposed: '$700+ Million in forfeitures, criminal indictments & sanctions blacklisting',
    executiveSummary: 'Institutional crypto liquidity desk onboarded a Caribbean OTC liquidity provider that funneled $85 Million in USDT/ETH directly originating from OFAC-sanctioned smart contract mixers and ransomware addresses through automated layering hops.',
    failureMechanism: 'On-chain transaction monitoring tools only checked direct 1-hop counterparty wallet addresses, failing to perform multi-hop graph clustering or detect mixer deposit signatures.',
    howMultiAgentPrevents: 'TMA-01 integrates on-chain clustering heuristics to trace 5-hop taint from sanctioned mixer pools; RUTA-03 automatically updates OFAC SDN smart contract address blacklists in real-time.',
    tradingLogs: [
      { timestamp: '2022-08-10 16:22:00', orderId: 'CRYPTO-OTC-8801', instrument: 'USDT / USD Wire Conversion', side: 'SELL', quantity: '$12,500,000 USDT', price: '$0.9998', venue: 'Institutional OTC Desk', traderId: 'CRYPTO_DESK_LEAD', desk: 'Digital Assets & Prime FX' },
      { timestamp: '2022-08-10 16:25:30', orderId: 'TX-ETH-HOP4', instrument: 'ETH Layering Contract', side: 'BUY', quantity: '8,200 ETH', price: '$1,820.00', venue: 'DEX Liquidity Pool', traderId: 'EXTERNAL_WALLET_0x9b', desk: 'Digital Assets & Prime FX', flagNotes: 'Originating wallet traces to Tornado Cash Pool 0xd90e2f92' }
    ],
    communicationLogs: [
      { timestamp: '2022-08-10 15:40:00', channel: 'Telegram', sender: 'OTC_Counterparty_Rep', receiver: 'Crypto_Desk_Lead', messageText: 'The USDT batch is coming from our secondary reserve pool in Seychelles. We ran it through automated liquidity routers to clean up dust balances. Ready for USD fiat wire out?' }
    ],
    applicableRules: [
      { regulator: 'OFAC', ruleCode: 'Executive Order 13694 & 13757', ruleTitle: 'Sanctioning Malicious Cyber-Enabled Activities & Mixer Blacklisting', statutorySummary: 'Prohibits any transaction involving property of designated cyber actors or mixer contracts.', historicalPrecedent: 'OFAC Tornado Cash Designation (2022)', maxPenaltyPotential: '$20M fine + Criminal forfeiture' },
      { regulator: 'FinCEN', ruleCode: '31 U.S.C. § 5318(g)', ruleTitle: 'Bank Secrecy Act / Unregistered Money Services Business (MSB)', statutorySummary: 'Mandatory SAR filing on illicit cryptocurrency mixing and unlicensed money transmission.', historicalPrecedent: 'FinCEN Enforcement against Bitzlato / Tornado Cash', maxPenaltyPotential: '$100M penalty' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2022-08-10 16:26:00',
        thought: 'Tracing on-chain fund origin across multi-hop graph clusters.',
        action: 'Execute blockchain taint and mixer provenance analysis.',
        toolInvoked: 'trace_crypto_mixer_taint()',
        scratchpad: {
          signalsDetected: ['84.2% of input liquidity originated from Tornado Cash 100 ETH pool within 4 hops', 'Taint score: 0.94 (Critical Risk)', 'High-velocity peeling chain transaction structure'],
          evidenceReferences: ['CRYPTO-OTC-8801', 'TX-ETH-HOP4', '0xd90e2f92'],
          confidence: 0.99
        }
      },
      {
        agentId: 'RUTA-03',
        agentName: 'Regulatory Update Tracker',
        stepNumber: 2,
        timestamp: '2022-08-10 16:27:00',
        thought: 'Verifying smart contract address against OFAC SDN List.',
        action: 'Match wallet and smart contract hash against OFAC Cyber Sanctions dataset.',
        toolInvoked: 'query_ofac_sdn_blockchain_registry()',
        scratchpad: {
          signalsDetected: ['Exact match on OFAC SDN smart contract address', 'Mandatory statutory asset freezing requirement under E.O. 13694'],
          evidenceReferences: ['OFAC Specially Designated Nationals List (Cyber)'],
          confidence: 1.0
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-11-001',
        correlationId: 'CORR-CRYPTO-11',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2022-08-10 16:28:00',
        payload: { thesis: 'Direct illicit fund origin from OFAC-sanctioned mixer with active layering evasion', riskScore: 100, evidenceHashes: ['0xmixer881'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 100,
      csaRiskScore: 90,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Deterministic cryptographic trace to OFAC-sanctioned smart contract requiring zero-tolerance immediate asset block.',
      resolutionMethod: 'REGULATORY_PRECEDENCE_OVERRIDE',
      compositeRiskScore: 100,
      confidenceInterval: [99, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'OFAC Sanctions Violation / Cyber Ransomware Laundering via Mixer',
      summaryNarrative: 'An OTC client attempted to convert $12.5M in USDT to USD fiat. Multi-hop blockchain forensics confirmed that 84.2% of the underlying tokens originated from an OFAC-sanctioned Tornado Cash smart contract address within the prior 48 hours.',
      targetedEntities: ['Seychelles OTC Provider Entity', 'Originating Ethereum Address 0x9b...'],
      quantifiedExposure: '$12,500,000 Attempted Wire Conversion',
      recommendedActions: ['Execute immediate asset block on OTC wallet and freeze pending USD wire', 'File OFAC Blocked Property Report within 10 business days', 'Submit expedited FinCEN SAR Form 111'],
      immutableSha256: '0x5591c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13e88'
    }
  },
  {
    id: 'scen-12',
    scenarioNumber: 12,
    title: 'SEC Regulation Best Interest (Reg BI) & Advisory Churning',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['FINRA'],
    domain: 'Customer Communications',
    severity: 'HIGH',
    historicalCaseName: 'SEC Enforcement Action on Reg BI & Excessive Retail Advisory Fees',
    enforcementYear: 2023,
    totalFinesImposed: '$21 Million in disgorgement, civil penalties, and customer compensation',
    executiveSummary: 'Wealth advisory desk repeatedly recommended complex, high-fee Class C mutual funds and leveraged structured notes to elderly and conservative retail clients, flipping positions every 90 days to maximize upfront broker commissions in direct violation of Reg BI care obligations.',
    failureMechanism: 'Supervisory surveillance systems lacked cost-benefit friction models to measure turnover rate and cost-to-equity ratios across retail advisory accounts.',
    howMultiAgentPrevents: 'TMA-01 calculates annualized turnover rate (>6.0) and cost-to-equity ratio (>15%); CSA-02 catches wealth advisor phone scripts downplaying risk profiles to conservative retirees.',
    tradingLogs: [
      { timestamp: '2023-05-12 11:20:00', orderId: 'RETAIL-CHURN-01', instrument: 'Class C Multi-Asset Mutual Fund', side: 'SELL', quantity: '$180,000', price: '$102.40', venue: 'Wealth Advisory Portal', traderId: 'ADVISOR_GREG', desk: 'Private Client Wealth', flagNotes: 'Held for only 78 days; incurred 1.75% 12b-1 ongoing distribution fee' },
      { timestamp: '2023-05-12 11:25:00', orderId: 'RETAIL-CHURN-02', instrument: '3x Leveraged BioTech Structured Note', side: 'BUY', quantity: '$180,000', price: '$100.00', venue: 'Wealth Advisory Portal', traderId: 'ADVISOR_GREG', desk: 'Private Client Wealth', flagNotes: 'Generated $4,500 upfront advisor commission' }
    ],
    communicationLogs: [
      { timestamp: '2023-05-11 16:30:00', channel: 'Voice Transcript', sender: 'Advisor_Greg', receiver: 'Client_Mrs_Henderson_79yo', messageText: 'Mrs. Henderson, we are rolling your safe mutual fund into this dynamic structured yield note. It gives you great downside protection and better monthly income for your retirement. No need to worry about the market volatility.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: 'Exchange Act Rule 15l-1 (Reg BI)', ruleTitle: 'Regulation Best Interest - Care and Conflict of Interest Obligations', statutorySummary: 'Brokers must act in retail customer best interest without placing firm financial interests ahead of customer.', historicalPrecedent: 'SEC Reg BI Enforcement Cases (2022-2024)', maxPenaltyPotential: '$25M firm penalty' },
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 2111', ruleTitle: 'Suitability & Excessive Trading (Quantitative Suitability)', statutorySummary: 'Prohibits trading in amounts or frequency that are excessive in light of customer investment profile.', historicalPrecedent: 'FINRA Churning Bar Orders', maxPenaltyPotential: '$10M restitution + Broker Bar' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2023-05-12 11:30:00',
        thought: 'Calculating account annualized turnover and cost-to-equity ratio.',
        action: 'Execute retail suitability and churning calculator.',
        toolInvoked: 'calculate_account_churning_metrics()',
        scratchpad: {
          signalsDetected: ['Annualized turnover rate: 7.2 (Threshold > 6.0 indicates per se churning)', 'Cost-to-equity ratio: 18.4% (Account must gain 18.4% annually just to break even)', 'Client risk tolerance listed as "Conservative Capital Preservation"'],
          evidenceReferences: ['RETAIL-CHURN-01', 'RETAIL-CHURN-02', 'Account Profile #8812'],
          confidence: 0.97
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2023-05-12 11:31:00',
        thought: 'Analyzing customer advisory call for deceptive safety guarantees and omission of structured note risk.',
        action: 'NLP suitability and promissory deception classifier.',
        toolInvoked: 'classify_suitability_deception()',
        scratchpad: {
          signalsDetected: ['Promissory assurance of "safe downside protection" on 3x leveraged product', 'Targeting 79-year-old conservative retiree', 'Failure to disclose upfront dealer placement commission'],
          evidenceReferences: ['Voice Audio Transcript #Henderson-0511'],
          confidence: 0.98
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-12-001',
        correlationId: 'CORR-REGBI-12',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2023-05-12 11:32:00',
        payload: { thesis: 'Severe Reg BI Care Obligation breach and fraudulent churning in elderly retail account', riskScore: 97, evidenceHashes: ['0xregbi99'], urgency: 'HIGH' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 97,
      csaRiskScore: 98,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Definitive mathematical proof of churning corroborated by deceptive oral representations on recorded advisor call.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 97,
      confidenceInterval: [95, 99],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: false,
      suspiciousActivityType: 'Securities Fraud / Reg BI Breach & Advisory Account Churning',
      summaryNarrative: 'Private wealth advisor engaged in excessive trading (turnover 7.2, cost-to-equity 18.4%) in a 79-year-old conservative retiree account, recommending high-risk 3x leveraged notes under the false verbal pretense of capital preservation to extract commissions.',
      targetedEntities: ['Private Wealth Advisory Desk', 'Registered Representative Advisor Greg'],
      quantifiedExposure: '$180,000 Account Principal ($21M Firm Supervisory Exposure)',
      recommendedActions: ['Reverse structured note purchase and restore mutual fund position without cost', 'Place advisor under heightened supervisory scrutiny', 'Initiate firm-wide Reg BI retail portfolio suitability review'],
      immutableSha256: '0x6691c94c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13f99'
    }
  },
  {
    id: 'scen-13',
    scenarioNumber: 13,
    title: 'Dodd-Frank Title VII Swap Data Repository (SDR) Reporting Omissions',
    primaryRegulator: 'CFTC',
    secondaryRegulators: ['SEC', 'ESMA'],
    domain: 'Trading Operations',
    severity: 'HIGH',
    historicalCaseName: 'CFTC Enforcement against Major Swap Dealers for Systemic SDR Reporting Failures',
    enforcementYear: 2021,
    totalFinesImposed: '$18 Million civil monetary penalties & compliance monitor',
    executiveSummary: 'Bank swap dealer failed to accurately report more than 150,000 OTC interest rate and FX non-deliverable forward swap transactions to a registered Swap Data Repository (DTCC SDR), omitting timestamps, Unique Swap Identifiers (USI), and valuation updates over a 3-year period.',
    failureMechanism: 'IT system upgrade during trade feed migration dropped message queues for bilateral uncleared swap lifecycle events, creating unmonitored backlogs without automated reconciliation.',
    howMultiAgentPrevents: 'TMA-01 performs real-time continuous reconciliation between front-office trade capture systems and outbound DTCC SDR confirmation acks; RUTA-03 tracks CFTC Part 43/45 real-time public reporting rules.',
    tradingLogs: [
      { timestamp: '2021-04-18 14:02:11', orderId: 'SWAP-IRS-5510', instrument: 'USD 5Y Interest Rate Swap $250M', side: 'SWAP', quantity: '$250,000,000 Notional', price: 'Fixed 1.45% vs SOFR', venue: 'Bilateral OTC', traderId: 'RATES_DESK_NY', desk: 'G10 Rates & Derivatives', flagNotes: 'SDR Outbound Queue Error: Failed to transmit USI to DTCC within mandatory 15-minute window' }
    ],
    communicationLogs: [
      { timestamp: '2021-04-18 14:45:00', channel: 'Email', sender: 'Trade_Ops_Lead', receiver: 'IT_Integration_Team', messageText: 'The DTCC API bridge is rejecting block trade payloads with error code ERR-45-USI. We have over 4,000 swap tickets piling up in the dead-letter queue today. Do not escalate to compliance yet, let us try to patch it over the weekend.' }
    ],
    applicableRules: [
      { regulator: 'CFTC', ruleCode: '17 C.F.R. Part 43 & Part 45', ruleTitle: 'Real-Time Public Reporting and Swap Data Recordkeeping', statutorySummary: 'Mandates timely, complete, and accurate reporting of swap creation and continuation data to SDRs.', historicalPrecedent: 'In re Deutsche Bank AG / Goldman Sachs Swap Dealer Penalties', maxPenaltyPotential: '$20M penalty' },
      { regulator: 'SEC', ruleCode: 'Regulation SBSR', ruleTitle: 'Security-Based Swap Data Repository Reporting', statutorySummary: 'Reporting of security-based swaps to registered SDRs within designated timeframes.', historicalPrecedent: 'SEC SDR Enforcement', maxPenaltyPotential: '$10M fine' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2021-04-18 14:50:00',
        thought: 'Surveilling DTCC SDR outbound queue confirmation acknowledgments.',
        action: 'Execute trade capture vs SDR ledger reconciliation.',
        toolInvoked: 'reconcile_sdr_reporting_queues()',
        scratchpad: {
          signalsDetected: ['4,120 OTC swap transactions dropped in dead-letter queue', 'Mandatory 15-minute CFTC Part 43 public reporting window breached for 100% of tickets', 'Total unrecorded swap notional: $8.4 Billion'],
          evidenceReferences: ['SWAP-IRS-5510', 'Dead-Letter Queue Log #SDR-0418'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2021-04-18 14:51:00',
        thought: 'Scanning operations emails for delayed compliance escalation of reporting backlogs.',
        action: 'NLP compliance suppression intent extraction.',
        toolInvoked: 'detect_reporting_suppression()',
        scratchpad: {
          signalsDetected: ['Explicit instruction to conceal SDR error backlog from compliance', 'Systemic failure to report persistent IT defect'],
          evidenceReferences: ['Email Trade_Ops_Lead to IT_Integration #210418'],
          confidence: 0.96
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-13-001',
        correlationId: 'CORR-SDR-13',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2021-04-18 14:52:00',
        payload: { thesis: 'Critical systemic breakdown in CFTC Part 43/45 SDR reporting with $8.4B unreported swap volume', riskScore: 92, evidenceHashes: ['0xsdr882'], urgency: 'HIGH' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 99,
      csaRiskScore: 88,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Confirmed technical reporting failure compounded by management hesitation to report regulatory incident.',
      resolutionMethod: 'REGULATORY_PRECEDENCE_OVERRIDE',
      compositeRiskScore: 94,
      confidenceInterval: [91, 96],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: false,
      suspiciousActivityType: 'Regulatory Reporting Failure / CFTC Part 43 & 45 SDR Non-Compliance',
      summaryNarrative: 'An API bridge error caused 4,120 OTC interest rate swaps totaling $8.4B in notional to fail DTCC SDR transmission, breaching mandatory CFTC real-time reporting rules, while operations staff delayed compliance notification.',
      targetedEntities: ['G10 Rates & Derivatives Desk', 'Trade Operations & IT Infrastructure'],
      quantifiedExposure: '$8,400,000,000 Unreported Notional ($18M Regulatory Fine Risk)',
      recommendedActions: ['Trigger emergency SDR reconciliation and replay dead-letter trade queue', 'File formal self-disclosure notification to CFTC Division of Market Oversight', 'Audit all swap dealer trade ingestion pipelines'],
      immutableSha256: '0x7791c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13a11'
    }
  },
  {
    id: 'scen-14',
    scenarioNumber: 14,
    title: 'FINRA Front-Running Institutional Pension Fund Block Orders',
    primaryRegulator: 'FINRA',
    secondaryRegulators: ['SEC'],
    domain: 'Trading Operations',
    severity: 'CRITICAL',
    historicalCaseName: 'FINRA Disciplinary Action for Front-Running & Trading Ahead of Customer Orders',
    enforcementYear: 2022,
    totalFinesImposed: '$16 Million in restitution, fines, and market bans',
    executiveSummary: 'Proprietary desk traders received a $400 Million liquidation parent order from a state public pension fund and traded ahead of the client order in proprietary accounts and personal accounts, driving up execution slippage for the pension fund by $4.8 Million.',
    failureMechanism: 'Information barriers between the institutional block execution desk and the principal algorithmic market-making desk were porous; shared order book visualization tools leaked pending order depths.',
    howMultiAgentPrevents: 'TMA-01 calculates time-delta correlation between institutional parent order ingestion and proprietary front-running fills (<500ms); CSA-02 surveils internal chats for order flow leaks.',
    tradingLogs: [
      { timestamp: '2022-09-14 10:14:02.100', orderId: 'INST-PARENT-901', instrument: 'TICKER: MEGA (Large Cap)', side: 'BUY', quantity: '2,000,000 shares ($400M Notional)', price: 'Market-on-Close / VWAP', venue: 'Institutional Agency Desk', traderId: 'AGENCY_EXEC_01', desk: 'Institutional Block Trading' },
      { timestamp: '2022-09-14 10:14:02.450', orderId: 'PROP-FRONT-01', instrument: 'TICKER: MEGA', side: 'BUY', quantity: '150,000 shares', price: '$198.50', venue: 'Nasdaq Direct', traderId: 'PROP_TRADER_MAX', desk: 'Principal Equities Prop', flagNotes: 'Executed 350ms after parent order logged; price rose 45 bps immediately' }
    ],
    communicationLogs: [
      { timestamp: '2022-09-14 10:13:40', channel: 'Bloomberg Chat', sender: 'Agency_Exec_01', receiver: 'Prop_Trader_Max', messageText: 'Big state pension is coming in with a 2M share buy in MEGA over the next hour. Step in front of it before the dark pool routing kicks off.' }
    ],
    applicableRules: [
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 5270 & 5320', ruleTitle: 'Front-Running of Block Transactions & Prohibition Against Trading Ahead of Customer Orders', statutorySummary: 'Prohibits trading in proprietary or personal accounts while in possession of non-public block order information.', historicalPrecedent: 'FINRA Rule 5270 Sanctions', maxPenaltyPotential: '$20M fine + Lifetime Industry Bar' },
      { regulator: 'SEC', ruleCode: 'Section 15(g) Exchange Act', ruleTitle: 'Written Policies & Procedures to Prevent Misuse of Non-Public Information', statutorySummary: 'Mandatory information barriers (Chinese Walls) between agency and prop desks.', historicalPrecedent: 'SEC v. Broker-Dealer Block Desks', maxPenaltyPotential: '$25M penalty' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2022-09-14 10:15:00',
        thought: 'Correlating block agency order receipt with proprietary principal fills.',
        action: 'Execute front-running time-delta anomaly detection.',
        toolInvoked: 'detect_front_running_correlation()',
        scratchpad: {
          signalsDetected: ['Proprietary buy order entered 350ms following $400M agency block receipt', 'Prop desk captured 45 bps price appreciation resulting from subsequent agency volume', 'Zero historical trading in MEGA by this prop trader over prior 30 days'],
          evidenceReferences: ['INST-PARENT-901', 'PROP-FRONT-01'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2022-09-14 10:15:45',
        thought: 'Scanning inter-desk Bloomberg chats for confidential client order leakage.',
        action: 'NLP Chinese Wall breach and front-running intent classifier.',
        toolInvoked: 'detect_chinese_wall_breach()',
        scratchpad: {
          signalsDetected: ['Explicit tipping of pending 2M share institutional order', 'Direct instruction: "step in front of it"'],
          evidenceReferences: ['Bloomberg Chat Agency_Exec to Prop_Trader_Max #220914'],
          confidence: 1.0
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-14-001',
        correlationId: 'CORR-FRONTRUN-14',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2022-09-14 10:16:00',
        payload: { thesis: 'Blatant FINRA Rule 5270 front-running of $400M pension fund order', riskScore: 100, evidenceHashes: ['0xfront999'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 100,
      csaRiskScore: 100,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Indisputable proof of pre-trade tipping and immediate sub-second proprietary execution ahead of customer block.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 100,
      confidenceInterval: [99, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Securities Fraud / FINRA Rule 5270 Front-Running & Breach of Fiduciary Duty',
      summaryNarrative: 'Agency execution trader leaked a confidential $400M pension fund block purchase in MEGA stock to a proprietary trader, who executed 150,000 shares 350ms ahead of the customer to capture price appreciation and cause client slippage.',
      targetedEntities: ['Agency Block Trading Desk', 'Principal Prop Equities Desk', 'Prop Trader Max'],
      quantifiedExposure: '$4,800,000 Client Slippage ($16M Fine & Disgorgement Exposure)',
      recommendedActions: ['Immediately disgorge prop profits to the pension fund client account', 'Suspend trading access for both involved traders immediately', 'Refer matter to FINRA Department of Enforcement & SEC Market Abuse Unit'],
      immutableSha256: '0x8891c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13b22'
    }
  },
  {
    id: 'scen-15',
    scenarioNumber: 15,
    title: 'OFAC SDN Dual-Use Tech Export Financing via Dubai Intermediary',
    primaryRegulator: 'OFAC',
    secondaryRegulators: ['BIS', 'FinCEN', 'DOJ'],
    domain: 'Anti-Money Laundering (AML)',
    severity: 'CRITICAL',
    historicalCaseName: 'OFAC & BIS Enforcement on Illicit Dual-Use Electronics & Aerospace Export Financing',
    enforcementYear: 2023,
    totalFinesImposed: '$35 Million criminal penalties and export license revocations',
    executiveSummary: 'Trade finance desk issued Letters of Credit (LC) and processed USD wire settlements for a Dubai-based freight forwarder purchasing specialized aerospace gyroscopes and radiation-hardened microchips ultimately destined for an OFAC-sanctioned Russian defense entity.',
    failureMechanism: 'Trade document screening relied solely on bill-of-lading consignee names, failing to verify end-user certificates, harmonized tariff codes (HTS), or nested ownership networks.',
    howMultiAgentPrevents: 'TMA-01 flags high-risk dual-use HTS codes and transshipment hubs (Dubai/Turkey); RUTA-03 correlates Export Administration Regulations (EAR) and OFAC SDN designations; CSA-02 catches freight diversion emails.',
    tradingLogs: [
      { timestamp: '2023-06-20 11:30:00', orderId: 'LC-TRADE-7712', instrument: 'Letter of Credit $4,850,000', side: 'SWAP', quantity: '$4,850,000 USD', price: 'LC Issuance', venue: 'Trade Finance Desk', traderId: 'TRADE_FIN_SPECIALIST', desk: 'Global Trade & Commodity Finance', flagNotes: 'Harmonized Code: 9014.20 (Aerospace Navigation Sensors) - Destination: Dubai Free Zone' }
    ],
    communicationLogs: [
      { timestamp: '2023-06-19 14:15:00', channel: 'Email', sender: 'Dubai_Freight_Agent', receiver: 'Trade_Fin_Specialist', messageText: 'The cargo will be re-manifested at Jebel Ali port before onward air freight delivery to our end-customer in Moscow. Make sure the LC does not mention the final delivery leg.' }
    ],
    applicableRules: [
      { regulator: 'OFAC', ruleCode: '31 C.F.R. Part 587', ruleTitle: 'Russian Harmful Foreign Activities Sanctions Regulations', statutorySummary: 'Prohibits facilitation or financing of dual-use goods to designated Russian entities.', historicalPrecedent: 'OFAC Export Financing Sanctions (2023)', maxPenaltyPotential: '$30M fine + Criminal prosecution' },
      { regulator: 'OFAC', ruleCode: '15 C.F.R. Part 744 (EAR)', ruleTitle: 'Bureau of Industry and Security (BIS) Entity List Controls', statutorySummary: 'Prohibits unauthorized export of items subject to EAR to listed foreign entities.', historicalPrecedent: 'BIS Export Control Settlements', maxPenaltyPotential: '$15M penalty' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2023-06-20 11:35:00',
        thought: 'Screening trade finance bill of lading and commodity classification codes.',
        action: 'Execute dual-use HTS and sanctions transshipment analyzer.',
        toolInvoked: 'screen_trade_finance_dual_use()',
        scratchpad: {
          signalsDetected: ['HTS Code 9014.20 classified as high-priority dual-use aerospace item', 'Transshipment hub routing through UAE free zone matches sanctions evasion topology', 'Letter of credit valued at $4.85M with incomplete end-user declaration'],
          evidenceReferences: ['LC-TRADE-7712', 'HTS Tariff Schedule 9014.20'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2023-06-20 11:36:00',
        thought: 'Scanning trade correspondence for freight diversion instructions.',
        action: 'NLP sanctions evasion and re-manifesting detection.',
        toolInvoked: 'detect_cargo_diversion_intent()',
        scratchpad: {
          signalsDetected: ['Explicit admission of re-manifesting in Dubai for onward delivery to Moscow', 'Direct instruction to omit final Russian delivery leg from LC'],
          evidenceReferences: ['Email Dubai_Freight_Agent #230619'],
          confidence: 1.0
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-15-001',
        correlationId: 'CORR-DUALUSE-15',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2023-06-20 11:37:00',
        payload: { thesis: 'Criminal OFAC/EAR sanctions violation involving dual-use aerospace technology financing', riskScore: 100, evidenceHashes: ['0xdualuse99'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 100,
      csaRiskScore: 100,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Conclusive evidence of illegal trade financing of dual-use defense tech to sanctioned jurisdiction.',
      resolutionMethod: 'REGULATORY_PRECEDENCE_OVERRIDE',
      compositeRiskScore: 100,
      confidenceInterval: [99, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'OFAC Sanctions Violation / Illegal Dual-Use Export Financing & Trade Fraud',
      summaryNarrative: 'Trade finance unit processed a $4.85M Letter of Credit for dual-use aerospace navigation gyroscopes (HTS 9014.20). Email surveillance confirms the cargo was intended to be re-manifested in Dubai for illicit transshipment to Moscow, Russia.',
      targetedEntities: ['Dubai Freight Forwarding Intermediary', 'Russian Defense Procurement Entity'],
      quantifiedExposure: '$4,850,000 Letter of Credit ($35M Penalty Risk)',
      recommendedActions: ['Immediately cancel and block Letter of Credit LC-TRADE-7712', 'Freeze associated USD settlement escrow funds under OFAC rules', 'Submit emergency disclosures to US Treasury OFAC, BIS, and DOJ'],
      immutableSha256: '0x9991c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13c33'
    }
  },
  {
    id: 'scen-16',
    scenarioNumber: 16,
    title: 'FCA Market Abuse Regulation (MAR) Ramp-and-Dump in Small-Cap AIM Stocks',
    primaryRegulator: 'FCA',
    secondaryRegulators: ['ESMA'],
    domain: 'Market Conduct',
    severity: 'HIGH',
    historicalCaseName: 'FCA Criminal Prosecution for Coordinated Market Manipulation on AIM',
    enforcementYear: 2023,
    totalFinesImposed: '£8.2 Million fines and 4-year custodial prison sentences',
    executiveSummary: 'Syndicate of small-cap brokers and social media promoters coordinated aggressive aggressive buy orders at market open (ramping) in London Stock Exchange AIM-listed shares while orchestrating pump campaigns across Reddit and Telegram, dumping millions of shares onto retail investors.',
    failureMechanism: 'Brokers operated across fragmented execution accounts to mask aggregate market share, keeping individual order sizes below statutory exchange alert thresholds.',
    howMultiAgentPrevents: 'TMA-01 tracks aggregate cross-broker account buying velocity (>60% of total AIM daily volume); CSA-02 crawls social media and chat channels to detect pump coordination.',
    tradingLogs: [
      { timestamp: '2023-09-05 08:00:15', orderId: 'AIM-RAMP-01', instrument: 'TICKER: ZULU (AIM Micro-Cap)', side: 'BUY', quantity: '500,000 shares', price: '18.5p (+32% jump)', venue: 'LSE AIM', traderId: 'SYNDICATE_TRADER_1', desk: 'Small Cap Execution' },
      { timestamp: '2023-09-05 14:15:00', orderId: 'AIM-DUMP-02', instrument: 'TICKER: ZULU', side: 'SELL', quantity: '1,200,000 shares', price: '24.0p (Liquidated to retail)', venue: 'LSE AIM', traderId: 'SYNDICATE_TRADER_2', desk: 'Small Cap Execution' }
    ],
    communicationLogs: [
      { timestamp: '2023-09-05 07:45:00', channel: 'Telegram', sender: 'Pump_Coordinator', receiver: 'Broker_Syndicate_Chat', messageText: 'At 8:00am sharp everyone hit the ask with 500k shares. We have 20 Telegram influencers blasting the lithium discovery rumor at 8:15. We dump our blocks between 23p and 25p.' }
    ],
    applicableRules: [
      { regulator: 'FCA', ruleCode: 'UK MAR Article 12 & Article 15', ruleTitle: 'Prohibition of Market Manipulation (Ramping and Dumping)', statutorySummary: 'Prohibits giving false or misleading signals as to the supply, demand or price of a financial instrument.', historicalPrecedent: 'FCA Final Notice v. Market Abuse Rings', maxPenaltyPotential: '£10M fine + Criminal imprisonment' },
      { regulator: 'FCA', ruleCode: 'FCA SYSC 18', ruleTitle: 'Whistleblowing and Market Surveillance Systems', statutorySummary: 'Mandatory STOR filing on coordinated market abuse.', historicalPrecedent: 'FCA STOR Sanctions', maxPenaltyPotential: '£5M firm penalty' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2023-09-05 08:05:00',
        thought: 'Analyzing market opening price spike and concentrated volume participation.',
        action: 'Execute small-cap ramping and liquidity dry-up detector.',
        toolInvoked: 'detect_ramping_market_manipulation()',
        scratchpad: {
          signalsDetected: ['Opening 15-minute volume accounted for 78% of 30-day average volume', 'Price jumped 32% on single syndicate member order flow', 'Rapid subsequent liquidation into retail buy-side order book'],
          evidenceReferences: ['AIM-RAMP-01', 'AIM-DUMP-02'],
          confidence: 0.98
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2023-09-05 08:06:00',
        thought: 'Analyzing external social media intelligence and chat surveillance for pump-and-dump coordination.',
        action: 'NLP market manipulation cartel intent classifier.',
        toolInvoked: 'detect_pump_dump_syndicate()',
        scratchpad: {
          signalsDetected: ['Explicit coordinated execution timing ("8:00am sharp")', 'Orchestrated social media influencer blast schedule', 'Predetermined exit target (23p-25p)'],
          evidenceReferences: ['Telegram Syndicate Chat #230905'],
          confidence: 1.0
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-16-001',
        correlationId: 'CORR-MAR-16',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2023-09-05 08:07:00',
        payload: { thesis: 'Coordinated UK MAR Article 15 market manipulation and pump-and-dump in AIM stock', riskScore: 98, evidenceHashes: ['0xmar881'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 98,
      csaRiskScore: 100,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Total confluence between anomalous price ramping and recorded social media pump cartel strategy.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 99,
      confidenceInterval: [97, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'FCA Suspicious Transaction and Order Report (STOR) / Market Manipulation',
      summaryNarrative: 'Coordinated syndicate of traders artificially ramped the price of AIM micro-cap stock ZULU by +32% at market open, synchronized with false social media rumors, before dumping 1.2M shares onto retail investors at inflated prices.',
      targetedEntities: ['Small Cap Execution Desk Syndicate', 'External Telegram Influencer Ring'],
      quantifiedExposure: '£1,450,000 Illicit Trading Proceeds (£8.2M Regulatory Fine Risk)',
      recommendedActions: ['Submit official FCA Suspicious Transaction and Order Report (STOR) immediately', 'Freeze executing brokerage accounts and hold liquidation balances', 'Refer evidence dossier to FCA Enforcement and LSE Market Surveillance'],
      immutableSha256: '0x1191c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13d44'
    }
  },
  {
    id: 'scen-17',
    scenarioNumber: 17,
    title: 'Senior Executive M&A "Shadow Trading" (SEC v. Panuwat Precedent)',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['DOJ'],
    domain: 'Trading Operations',
    severity: 'HIGH',
    historicalCaseName: 'SEC v. Matthew Panuwat (First-Ever Shadow Trading Trial)',
    enforcementYear: 2024,
    totalFinesImposed: '$1.2 Million civil penalties and public company officer debarment',
    executiveSummary: 'Biotech business development executive learned confidentially that his company (Medivation) was about to be acquired by Pfizer at a massive premium. Knowing that peer companies would experience sympathetic stock price jumps, he bought call options in a direct competitor (Incyte) within 7 minutes of receiving the confidential email.',
    failureMechanism: 'Traditional insider trading surveillance only monitored trading in the direct issuer or acquirer securities, completely ignoring economically linked peer competitors (Shadow Trading).',
    howMultiAgentPrevents: 'TMA-01 maps equity industry correlation graphs and flags peer-stock option surges following internal M&A notifications; CSA-02 catches internal deal sign-off emails.',
    tradingLogs: [
      { timestamp: '2016-08-18 15:35:12', orderId: 'SHADOW-OPT-01', instrument: 'INCY (Incyte Corp) Out-of-the-Money Call Options', side: 'BUY', quantity: '578 call option contracts ($117,000 investment)', price: '$2.05', venue: 'CBOE', traderId: 'EXEC_MATT', desk: 'Corporate Personal Account', flagNotes: 'Purchased 7 minutes after CEO emailed confidential Pfizer acquisition terms' }
    ],
    communicationLogs: [
      { timestamp: '2016-08-18 15:28:00', channel: 'Email', sender: 'CEO_Medivation', receiver: 'Executive_Matt', messageText: 'CONFIDENTIAL: Pfizer has agreed to our final buyout price of $81.50 per share. Board approval scheduled tonight. Announcement Monday morning.' }
    ],
    applicableRules: [
      { regulator: 'SEC', ruleCode: 'Section 10(b) & Rule 10b-5 (Misappropriation Theory)', ruleTitle: 'Shadow Trading & Breach of Confidentiality Duty', statutorySummary: 'Trading in securities of economically linked peer company using confidential employer MNPI.', historicalPrecedent: 'SEC v. Panuwat (2024 Jury Verdict)', maxPenaltyPotential: 'Treble civil damages + Officer/Director Bar' },
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 2010', ruleTitle: 'Standards of Commercial Honor', statutorySummary: 'Misuse of proprietary information obtained during employment.', historicalPrecedent: 'FINRA Employee Trading Bar Orders', maxPenaltyPotential: '$5M penalty' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2016-08-18 15:36:00',
        thought: 'Correlating employee personal account trading against corporate restricted list and peer correlation graph.',
        action: 'Execute peer-industry shadow trading correlation analyzer.',
        toolInvoked: 'detect_shadow_trading_correlation()',
        scratchpad: {
          signalsDetected: ['Employee bought out-of-the-money call options in direct competitor INCY (0.84 correlation)', 'Execution occurred 7 minutes after confidential M&A acquisition email receipt', 'Trade consumed entire liquid cash balance in employee account'],
          evidenceReferences: ['SHADOW-OPT-01', 'Peer Correlation Graph Medivation-Incyte'],
          confidence: 0.96
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2016-08-18 15:37:00',
        thought: 'Scanning corporate email for MNPI M&A milestone notifications.',
        action: 'NLP M&A acquisition confidential milestone tracker.',
        toolInvoked: 'extract_confidential_deal_timing()',
        scratchpad: {
          signalsDetected: ['Explicit confidential CEO email with definitive buyout price and board sign-off schedule', 'Direct temporal link to option trade timing (7-minute gap)'],
          evidenceReferences: ['Email CEO_Medivation #160818'],
          confidence: 0.99
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-17-001',
        correlationId: 'CORR-SHADOW-17',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2016-08-18 15:38:00',
        payload: { thesis: 'Novel Shadow Insider Trading: Employee used employer M&A MNPI to trade peer company call options', riskScore: 94, evidenceHashes: ['0xshadow881'], urgency: 'HIGH' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 96,
      csaRiskScore: 99,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Novel shadow trading doctrine validated by direct temporal proximity to confidential acquisition email.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 96,
      confidenceInterval: [93, 98],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Securities Fraud / Insider Trading (Shadow Trading Theory)',
      summaryNarrative: 'Senior executive purchased $117,000 in short-dated call options in peer competitor Incyte Corp 7 minutes after receiving a confidential CEO email confirming the imminent acquisition of his employer Medivation by Pfizer at a premium.',
      targetedEntities: ['Matthew Panuwat', 'Corporate Personal Trading Account'],
      quantifiedExposure: '$107,000 Illicit Profit ($1.2M SEC Civil Liability & Director Bar)',
      recommendedActions: ['Freeze employee personal trading account privileges', 'Refer case to SEC Division of Enforcement under SEC v. Panuwat precedent', 'Update employee code of conduct and restricted trading list to include peer industry basket tickers'],
      immutableSha256: '0x2291c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13e55'
    }
  },
  {
    id: 'scen-18',
    scenarioNumber: 18,
    title: 'Commercial Real Estate (CRE) Syndicated Loan Value Overstatement',
    primaryRegulator: 'SEC',
    secondaryRegulators: ['OCC', 'Fed', 'DOJ'],
    domain: 'Lending Activities',
    severity: 'HIGH',
    historicalCaseName: 'Federal Bank Regulators Enforcement on Inflated Commercial Property Appraisals',
    enforcementYear: 2023,
    totalFinesImposed: '$32 Million in penalties, loan write-downs, and officer bans',
    executiveSummary: 'Commercial lending syndication officers falsified Debt Service Coverage Ratios (DSCR) and fabricated tenant occupancy certificates to overstate commercial office building appraisals by $85 Million, offloading toxic tranches to regional syndicate participant banks.',
    failureMechanism: 'Lending origination teams maintained separate informal Excel underwriting models that inflated projected rent rolls, while scrubbing real occupancy drop-offs from official credit committee memos.',
    howMultiAgentPrevents: 'TMA-01 cross-checks borrower operating account cash flows against stated debt service numbers; CSA-02 catches credit analyst emails highlighting suppressed vacancy rates.',
    tradingLogs: [
      { timestamp: '2023-07-12 10:00:00', orderId: 'CRE-LOAN-SYND-01', instrument: 'Syndicated CRE Senior Note $140,000,000', side: 'SWAP', quantity: '$140,000,000 Principal', price: 'SOFR + 375 bps', venue: 'Syndicated Loan Market', traderId: 'CRE_ORIGINATOR_SAM', desk: 'Commercial Real Estate Syndication', flagNotes: 'Underwritten DSCR: 1.45x | Actual cashflow DSCR: 0.88x (In default)' }
    ],
    communicationLogs: [
      { timestamp: '2023-07-11 16:20:00', channel: 'Email', sender: 'Credit_Analyst_Dan', receiver: 'CRE_Originator_Sam', messageText: 'Sam, the anchor tech tenant sent a notice terminating 4 floors in October. If we include this in the underwriting model, DSCR drops to 0.88x and the loan-to-value exceeds 90%. We cannot syndicate this.' },
      { timestamp: '2023-07-11 16:25:30', channel: 'Email', sender: 'CRE_Originator_Sam', receiver: 'Credit_Analyst_Dan', messageText: 'Leave the anchor lease in the model as active for 2024. The termination letter is conditional. We need to close this $140M syndicate before quarter-end.' }
    ],
    applicableRules: [
      { regulator: 'OCC', ruleCode: '12 U.S.C. § 1818', ruleTitle: 'Unsafe or Unsound Banking Practices & Commercial Real Estate Lending Standards', statutorySummary: 'Prohibits misleading representations regarding loan collateral and borrower creditworthiness.', historicalPrecedent: 'OCC & Fed Enforcement on Commercial Lending Underwriting', maxPenaltyPotential: '$35M civil penalty + Restitution' },
      { regulator: 'DOJ', ruleCode: '18 U.S.C. § 1344', ruleTitle: 'Bank Fraud & False Statements to Financial Institutions', statutorySummary: 'Felony prohibition on knowingly executing a scheme to defraud a financial institution.', historicalPrecedent: 'Federal Bank Fraud Indictments', maxPenaltyPotential: '30-year imprisonment + Forfeiture' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2023-07-12 10:10:00',
        thought: 'Reconciling borrower operating deposit statements against stated DSCR model inputs.',
        action: 'Execute commercial real estate cash flow reconciliation.',
        toolInvoked: 'audit_cre_dscr_cashflow()',
        scratchpad: {
          signalsDetected: ['Actual rent receipts ($520k/mo) fail to cover monthly debt service ($610k/mo)', 'Real effective DSCR is 0.88x (Severe covenant breach)', 'Stated DSCR (1.45x) is mathematically impossible based on bank deposit ledger'],
          evidenceReferences: ['CRE-LOAN-SYND-01', 'Borrower Operating Account #7712'],
          confidence: 0.99
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2023-07-12 10:11:00',
        thought: 'Scanning loan syndication emails for intentional omission of tenant lease cancellations.',
        action: 'NLP loan underwriting fraud intent classifier.',
        toolInvoked: 'detect_loan_underwriting_fraud()',
        scratchpad: {
          signalsDetected: ['Credit analyst explicitly warned about anchor tenant termination', 'Originator directive to conceal termination and close syndicate anyway'],
          evidenceReferences: ['Email Analyst_Dan to Originator_Sam #230711'],
          confidence: 0.99
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-18-001',
        correlationId: 'CORR-CRE-18',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2023-07-12 10:12:00',
        payload: { thesis: 'Felony bank fraud and syndicated commercial loan underwriting falsification ($140M exposure)', riskScore: 98, evidenceHashes: ['0xcre999'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 99,
      csaRiskScore: 99,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Undeniable proof of intentional falsification of loan documents to offload toxic debt to syndicate banks.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 99,
      confidenceInterval: [98, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Bank Fraud / Commercial Real Estate Loan Falsification & Syndicate Deception',
      summaryNarrative: 'Commercial loan originator intentionally suppressed anchor tenant lease termination notices to falsely state a 1.45x DSCR (actual 0.88x) to syndicate a $140M senior commercial real estate note to participant regional banks.',
      targetedEntities: ['Commercial Real Estate Syndication Desk Lead', 'Borrower Entity'],
      quantifiedExposure: '$140,000,000 Syndicated Note Principal ($32M Regulatory Penalty Risk)',
      recommendedActions: ['Halt syndication closing and escrow disbursements immediately', 'Issue formal disclosure and cure notice to syndicate participant banks', 'Initiate emergency referral to OCC, Federal Reserve, and DOJ Bank Fraud Unit'],
      immutableSha256: '0x3391c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13f66'
    }
  },
  {
    id: 'scen-19',
    scenarioNumber: 19,
    title: 'FINRA Rule 3110 Supervisory Control Failure in Remote Trading',
    primaryRegulator: 'FINRA',
    secondaryRegulators: ['SEC'],
    domain: 'Trading Operations',
    severity: 'HIGH',
    historicalCaseName: 'FINRA Sanctions against Broker-Dealer for Inadequate Remote Trading Supervision',
    enforcementYear: 2022,
    totalFinesImposed: '$12 Million in penalties and supervisory compliance mandates',
    executiveSummary: 'Branch supervisor automatically rubber-stamped margin limit and risk exception requests submitted by a remote options trader who accumulated an unauthorized $220 Million directional gamma position that went undetected for 14 weeks.',
    failureMechanism: 'Remote work supervisory protocols relied on passive email confirmations without requiring secondary risk officer reviews or objective position reconciliation.',
    howMultiAgentPrevents: 'TMA-01 continuously audits supervisory override approval velocity and detects rubber-stamping (approvals within <2 seconds); CSA-02 detects supervisor absence.',
    tradingLogs: [
      { timestamp: '2022-10-04 09:15:00', orderId: 'LIMIT-OVR-881', instrument: 'SPY Index Options Short Put Position', side: 'OPTION', quantity: '$220,000,000 Gross Gamma Exposure', price: 'Margin Override Approved', venue: 'Internal Risk Portal', traderId: 'REMOTE_TRADER_LUKE', desk: 'Remote Quantitative Options', flagNotes: 'Supervisor approval granted in 1.4 seconds without risk metric review' }
    ],
    communicationLogs: [
      { timestamp: '2022-10-04 09:14:50', channel: 'Slack', sender: 'Remote_Trader_Luke', receiver: 'Branch_Supervisor_Tom', messageText: 'Tom, just pushed through another overnight margin override ticket for the SPY puts. Please hit approve so my orders don’t bounce at the open.' },
      { timestamp: '2022-10-04 09:15:01', channel: 'Slack', sender: 'Branch_Supervisor_Tom', receiver: 'Remote_Trader_Luke', messageText: 'Approved buddy. Trust you know what you are doing. Heading out for golf.' }
    ],
    applicableRules: [
      { regulator: 'FINRA', ruleCode: 'FINRA Rule 3110 & 3120', ruleTitle: 'Supervision & Supervisory Control System', statutorySummary: 'Mandates robust written supervisory procedures and active oversight of remote branch personnel.', historicalPrecedent: 'FINRA Remote Supervision Enforcement', maxPenaltyPotential: '$15M penalty + CCO sanctions' },
      { regulator: 'SEC', ruleCode: 'Section 15(b)(4)(E)', ruleTitle: 'Failure Reasonably to Supervise', statutorySummary: 'Broker-dealer liability for failure to supervise rogue employee conduct.', historicalPrecedent: 'SEC Supervisory Settlements', maxPenaltyPotential: '$20M firm fine' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2022-10-04 09:16:00',
        thought: 'Auditing supervisory override approval duration and cumulative desk risk accumulation.',
        action: 'Execute supervisory override rubber-stamp detector.',
        toolInvoked: 'detect_supervisory_rubber_stamping()',
        scratchpad: {
          signalsDetected: ['$220M margin override approved in 1.4 seconds', 'Trader has accumulated 4.2x approved desk risk limits', 'Supervisor approved 48 consecutive limit overrides over 14 weeks without requesting collateral'],
          evidenceReferences: ['LIMIT-OVR-881', 'Risk Portal Audit Logs'],
          confidence: 0.98
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2022-10-04 09:16:45',
        thought: 'Scanning Slack messages for dereliction of supervisory duty.',
        action: 'NLP supervisory dereliction classifier.',
        toolInvoked: 'detect_supervisory_dereliction()',
        scratchpad: {
          signalsDetected: ['Supervisor admitted zero review of risk position ("Trust you know what you are doing")', 'Immediate abandonment of supervisory post'],
          evidenceReferences: ['Slack Chat Luke-Tom #221004'],
          confidence: 0.99
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-19-001',
        correlationId: 'CORR-SUPV-19',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2022-10-04 09:17:00',
        payload: { thesis: 'Severe FINRA Rule 3110 failure to supervise resulting in unauthorized $220M risk concentration', riskScore: 95, evidenceHashes: ['0xsupv991'], urgency: 'HIGH' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 98,
      csaRiskScore: 99,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Indisputable proof of supervisory rubber-stamping resulting in massive unhedged rogue risk accumulation.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 98,
      confidenceInterval: [96, 99],
      requiresHitlEscalation: true,
      escalationLevel: 'L2_COMPLIANCE_OFFICER'
    },
    sarDossier: {
      sarFilingMandatory: false,
      suspiciousActivityType: 'Supervisory Control Failure / FINRA Rule 3110 & Rogue Risk Accumulation',
      summaryNarrative: 'Branch supervisor repeatedly rubber-stamped margin limit overrides (approving a $220M position in 1.4 seconds) without reviewing position risk or collateral, allowing a remote trader to run massive unauthorized options books.',
      targetedEntities: ['Remote Options Trading Desk', 'Branch Supervisor Tom'],
      quantifiedExposure: '$220,000,000 Unauthorized Gross Position ($12M Supervisory Fine Risk)',
      recommendedActions: ['Revoke supervisor override privileges immediately', 'Force-liquidate unauthorized options risk back within approved desk limits', 'Initiate FINRA Rule 3120 supervisory system overhaul'],
      immutableSha256: '0x4491c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13e77'
    }
  },
  {
    id: 'scen-20',
    scenarioNumber: 20,
    title: 'Bank Secrecy Act Structuring & Smurfing Deposits to Evade CTR Filing',
    primaryRegulator: 'FinCEN',
    secondaryRegulators: ['DOJ', 'IRS-CI', 'OCC'],
    domain: 'Anti-Money Laundering (AML)',
    severity: 'HIGH',
    historicalCaseName: 'FinCEN & Federal Law Enforcement Prosecution for Structured Cash Smurfing Ring',
    enforcementYear: 2023,
    totalFinesImposed: '$15 Million civil forfeiture and criminal structuring convictions',
    executiveSummary: 'An organized business customer used 6 different individuals (smurfs) to deposit cash amounts calibrated precisely between $9,400 and $9,950 across 12 branch locations within a 72-hour window to intentionally evade Currency Transaction Report (CTR) filing thresholds under 31 U.S.C. § 5324.',
    failureMechanism: 'Branch teller systems only evaluated deposits on a per-branch, per-customer single-day basis, failing to perform cross-branch entity network aggregation.',
    howMultiAgentPrevents: 'TMA-01 performs real-time graph aggregation across geographical branch networks to flag structured cash patterns ($9k-$9.99k); RUTA-03 automatically prepares mandatory FinCEN SAR Form 111.',
    tradingLogs: [
      { timestamp: '2023-11-02 09:30:00', orderId: 'CASH-DEP-BR01', instrument: 'Physical Cash Deposit', side: 'BUY', quantity: '$9,900 Cash', price: 'USD', venue: 'Branch #1 (Downtown)', traderId: 'TELLER_01', desk: 'Retail Branch Banking' },
      { timestamp: '2023-11-02 11:15:00', orderId: 'CASH-DEP-BR04', instrument: 'Physical Cash Deposit', side: 'BUY', quantity: '$9,850 Cash', price: 'USD', venue: 'Branch #4 (Midtown)', traderId: 'TELLER_14', desk: 'Retail Branch Banking' },
      { timestamp: '2023-11-02 14:40:00', orderId: 'CASH-DEP-BR09', instrument: 'Physical Cash Deposit', side: 'BUY', quantity: '$9,950 Cash', price: 'USD', venue: 'Branch #9 (Suburbs)', traderId: 'TELLER_22', desk: 'Retail Branch Banking', flagNotes: 'Aggregated total across branches: $88,600 within 24 hours' }
    ],
    communicationLogs: [
      { timestamp: '2023-11-02 08:45:00', channel: 'WhatsApp (Off-Channel)', sender: 'Smurf_Ring_Leader', receiver: 'Deposit_Runner_3', messageText: 'Never deposit 10,000 or more in one shot or the bank will make you fill out the IRS form. Keep every drop under $9,900 and hit 3 different branches before lunch.' }
    ],
    applicableRules: [
      { regulator: 'FinCEN', ruleCode: '31 U.S.C. § 5324 & 31 C.F.R. § 1010.314', ruleTitle: 'Structuring Transactions to Evade Currency Transaction Reporting (CTR)', statutorySummary: 'Prohibits breaking down cash deposits into amounts below $10,000 to evade CTR filing.', historicalPrecedent: 'Federal Criminal Structuring Prosecutions', maxPenaltyPotential: '$15M forfeiture + 5-year imprisonment' },
      { regulator: 'FinCEN', ruleCode: '31 U.S.C. § 5318(g)', ruleTitle: 'Suspicious Activity Report (SAR) Filing Mandate', statutorySummary: 'Mandatory filing within 30 days of detecting structured transaction pattern.', historicalPrecedent: 'FinCEN BSA Enforcement', maxPenaltyPotential: '$20M civil penalty' }
    ],
    defaultAgentTraces: [
      {
        agentId: 'TMA-01',
        agentName: 'Transaction Monitor Agent',
        stepNumber: 1,
        timestamp: '2023-11-02 15:00:00',
        thought: 'Aggregating sub-$10,000 cash deposits across enterprise branch network.',
        action: 'Execute smurfing and structuring velocity cluster detector.',
        toolInvoked: 'detect_smurfing_structuring_velocity()',
        scratchpad: {
          signalsDetected: ['9 deposits calibrated between $9,800 and $9,950 within 6 hours', 'Total cash aggregate: $88,600 across 6 branches', 'Common ultimate beneficiary account #4401'],
          evidenceReferences: ['CASH-DEP-BR01', 'CASH-DEP-BR04', 'CASH-DEP-BR09'],
          confidence: 1.0
        }
      },
      {
        agentId: 'CSA-02',
        agentName: 'Communication Scanner Agent',
        stepNumber: 2,
        timestamp: '2023-11-02 15:01:00',
        thought: 'Scanning courier communications obtained via law enforcement coordination.',
        action: 'NLP structuring evasion directive extraction.',
        toolInvoked: 'extract_structuring_evasion_intent()',
        scratchpad: {
          signalsDetected: ['Explicit directive to stay under $9,900 to evade IRS CTR filing', 'Coordinated multi-branch distribution schedule'],
          evidenceReferences: ['WhatsApp Courier Transcript #231102'],
          confidence: 1.0
        }
      }
    ],
    defaultA2AMessages: [
      {
        id: 'A2A-20-001',
        correlationId: 'CORR-STRUCT-20',
        sender: 'TMA-01',
        receiver: 'CONFLICT-ENGINE',
        performative: 'INFORM',
        timestamp: '2023-11-02 15:02:00',
        payload: { thesis: 'Criminal cash structuring and smurfing ring evading BSA CTR filing ($88.6k aggregate)', riskScore: 100, evidenceHashes: ['0xstruct999'], urgency: 'IMMEDIATE' }
      }
    ],
    defaultConflictResolution: {
      conflictIdentified: false,
      tmaRiskScore: 100,
      csaRiskScore: 100,
      rutaRiskMultiplier: 1.0,
      disputeRationale: 'Classic textbook structuring pattern matching statutory definition under 31 U.S.C. § 5324.',
      resolutionMethod: 'BAYESIAN_EVIDENTIARY_FUSION',
      compositeRiskScore: 100,
      confidenceInterval: [99, 100],
      requiresHitlEscalation: true,
      escalationLevel: 'L3_CCO_LEGAL'
    },
    sarDossier: {
      sarFilingMandatory: true,
      suspiciousActivityType: 'Bank Secrecy Act / Cash Structuring & Smurfing to Evade CTR Filing',
      summaryNarrative: 'An organized network executed 9 cash deposits between $9,800 and $9,950 totaling $88,600 across 6 distinct branch locations in 6 hours into a single beneficiary business account, deliberately structured to evade CTR filing.',
      targetedEntities: ['Beneficiary Commercial Account #4401', 'Deposit Runner Network'],
      quantifiedExposure: '$88,600 Structured Cash ($15M Civil Forfeiture & Criminal Liability)',
      recommendedActions: ['File mandatory FinCEN Suspicious Activity Report (SAR) Form 111 immediately', 'Place immediate hold on beneficiary account debits', 'Transmit referral to FinCEN and IRS Criminal Investigation'],
      immutableSha256: '0x5591c84c7d018b4512e0941cb09f022718a36c84f51e06d9b4b089c20a9a13e88'
    }
  }
];
