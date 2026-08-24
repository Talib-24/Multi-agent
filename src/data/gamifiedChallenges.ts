import { UserChallengeQuestion } from '../types/compliance';

export const COMPLIANCE_CHALLENGES: UserChallengeQuestion[] = [
  {
    id: 'chal-01',
    scenarioId: 'scen-01',
    question: 'Archegos Synthetic Exposure: TMA-01 detects an unhedged $770M Total Return Swap (TRS) position with single-issuer delta >35% of free float. The hedge fund CFO asserts over Bloomberg that this is a benign cross-market hedge. As Senior Surveillance Officer, what is your immediate statutory action?',
    roleContext: 'Senior Compliance Officer',
    options: [
      {
        id: 'opt-a',
        label: 'Accept the CFO explanation and dismiss the alert since Total Return Swaps do not require standard 13D equity disclosures.',
        isCorrect: false,
        rationale: 'INCORRECT. Synthetic swaps masking concentrated economic ownership violate SEC Section 10(b) and Dodd-Frank Title VII counterparty safety rules, as established in SEC v. Archegos.'
      },
      {
        id: 'opt-b',
        label: 'Immediately accelerate margin collateral requirements, freeze further swap creation, and file a FinCEN SAR regarding concealed synthetic concentration.',
        isCorrect: true,
        rationale: 'CORRECT! Multi-broker synthetic swap accumulation without collateral backing poses systemic insolvency risk and violates antifraud provisions.'
      },
      {
        id: 'opt-c',
        label: 'Route the issue to the junior equities sales assistant to follow up at month-end.',
        isCorrect: false,
        rationale: 'INCORRECT. Delaying action on massive synthetic concentration breaches risk management obligations and leads to severe counterparty contagion.'
      }
    ],
    regulatoryReference: 'SEC Section 10(b), Rule 10b-5 & CFTC Part 23',
    points: 100
  },
  {
    id: 'chal-02',
    scenarioId: 'scen-02',
    question: 'Off-Channel WhatsApp Evasion: CSA-02 flags a Macro FX Managing Director asking a client to "ping my personal Signal/WhatsApp on personal cell and delete this chat." What supervisory protocol must be executed immediately?',
    roleContext: 'Tier-1 Junior Surveillance Analyst',
    options: [
      {
        id: 'opt-a',
        label: 'Ignore the message because personal mobile devices are outside firm surveillance jurisdiction.',
        isCorrect: false,
        rationale: 'INCORRECT. SEC and CFTC have imposed over $2.8 Billion in penalties on banks for failing to monitor and retain business-related communications on personal devices.'
      },
      {
        id: 'opt-b',
        label: 'Flag as Critical Books & Records violation under Exchange Act Rule 17a-4, issue forensic device imaging notice, and escalate to Legal Counsel.',
        isCorrect: true,
        rationale: 'CORRECT! Firm supervisors must ensure all business-related communications are captured and preserved under SEA Rule 17a-4 and FINRA Rule 3110.'
      },
      {
        id: 'opt-c',
        label: 'Send a polite Slack reminder to the desk head to use Bloomberg chat next time.',
        isCorrect: false,
        rationale: 'INCORRECT. Deliberate off-channel migration with deletion instructions indicates willful evasion of federal recordkeeping mandates requiring formal compliance intervention.'
      }
    ],
    regulatoryReference: 'SEC Exchange Act Rule 17a-4(b)(4) & FINRA Rule 3110',
    points: 100
  },
  {
    id: 'chal-03',
    scenarioId: 'scen-03',
    question: 'Flash Crash Spoofing: An algorithmic trading account submits 2,500 E-mini S&P sell orders and cancels them within 43 milliseconds, while simultaneously executing buy orders at lower prices. Which statutory violation has occurred?',
    roleContext: 'Senior Compliance Officer',
    options: [
      {
        id: 'opt-a',
        label: 'Disruptive Trading Practices / Spoofing under CEA Section 4c(a)(5)(C) and FINRA Rule 5210.',
        isCorrect: true,
        rationale: 'CORRECT! Submitting bids or offers with the intent to cancel before execution to create artificial book depth constitutes illegal spoofing.'
      },
      {
        id: 'opt-b',
        label: 'Legitimate high-frequency latency arbitrage and liquidity provision.',
        isCorrect: false,
        rationale: 'INCORRECT. Flashing orders without bona fide intention to execute is criminal market manipulation (CFTC v. Navinder Sarao).'
      },
      {
        id: 'opt-c',
        label: 'Standard algorithmic delta rebalancing.',
        isCorrect: false,
        rationale: 'INCORRECT. 98%+ cancellation within sub-50ms with matched execution on opposite book side is spoofing.'
      }
    ],
    regulatoryReference: 'Commodity Exchange Act Section 4c(a)(5)(C) & FINRA 5210',
    points: 100
  },
  {
    id: 'chal-04',
    scenarioId: 'scen-06',
    question: 'OFAC SWIFT Wire Stripping: A wire operations unit strips the originator name "Bank of Khartoum" from SWIFT MT103 field 50 before routing USD funds through New York clearing. What is the institutional liability under US Sanctions laws?',
    roleContext: 'Chief Compliance Officer (CCO)',
    options: [
      {
        id: 'opt-a',
        label: 'No liability if the underlying commercial transaction involved non-military agricultural goods.',
        isCorrect: false,
        rationale: 'INCORRECT. US economic sanctions strictly prohibit routing any USD payments through the US financial system involving sanctioned governments or SDN entities regardless of product type.'
      },
      {
        id: 'opt-b',
        label: 'Criminal sanctions evasion and wire fraud under 31 CFR Part 538; immediate mandatory asset blocking and notification to OFAC.',
        isCorrect: true,
        rationale: 'CORRECT! Deliberate stripping of wire metadata to evade US sanctions filters resulted in historic penalties (e.g. $8.9B BNP Paribas settlement).'
      },
      {
        id: 'opt-c',
        label: 'Minor clerical reporting discrepancy resolvable via quarterly audit correction.',
        isCorrect: false,
        rationale: 'INCORRECT. Systemic wire stripping constitutes intentional criminal evasion with severe civil and criminal penalties.'
      }
    ],
    regulatoryReference: 'OFAC 31 C.F.R. Parts 538/560 & 18 U.S.C. § 1343',
    points: 100
  },
  {
    id: 'chal-05',
    scenarioId: 'scen-17',
    question: 'Shadow Insider Trading: An executive uses confidential employer acquisition news to purchase call options in a direct peer competitor that is not party to the transaction. Is this actionable by the SEC?',
    roleContext: 'Senior Compliance Officer',
    options: [
      {
        id: 'opt-a',
        label: 'Yes. Under the Misappropriation Theory and SEC v. Panuwat precedent, trading in an economically linked peer company using confidential employer MNPI violates Rule 10b-5.',
        isCorrect: true,
        rationale: 'CORRECT! SEC v. Panuwat established that trading in economically linked competitors using confidential employer information constitutes illegal insider trading.'
      },
      {
        id: 'opt-b',
        label: 'No. Insider trading laws strictly apply only to securities of the direct acquiring or target company.',
        isCorrect: false,
        rationale: 'INCORRECT. The federal jury verdict in SEC v. Panuwat confirmed that shadow trading in peer securities violates Section 10(b).'
      },
      {
        id: 'opt-c',
        label: 'Only if the executive was also on the board of directors of the competitor.',
        isCorrect: false,
        rationale: 'INCORRECT. Fiduciary duty to one’s own employer prohibits misappropriating its confidential deal information for personal trading in any correlated security.'
      }
    ],
    regulatoryReference: 'SEC Section 10(b), Rule 10b-5 & SEC v. Panuwat (2024)',
    points: 100
  },
  {
    id: 'chal-06',
    scenarioId: 'scen-20',
    question: 'BSA Cash Structuring: A customer makes 9 cash deposits of $9,900 across 6 branches in 6 hours. The customer claims these are legitimate retail store sales. What is the mandatory legal obligation of the bank?',
    roleContext: 'Senior Compliance Officer',
    options: [
      {
        id: 'opt-a',
        label: 'File a mandatory Suspicious Activity Report (SAR) Form 111 with FinCEN within 30 days under 31 U.S.C. § 5324, without tipping off the customer.',
        isCorrect: true,
        rationale: 'CORRECT! Breaking cash deposits into amounts below $10,000 to evade CTR filings is illegal structuring under the Bank Secrecy Act and requires a confidential SAR filing.'
      },
      {
        id: 'opt-b',
        label: 'Inform the customer that if they deposit $100 more, they will trigger a CTR form.',
        isCorrect: false,
        rationale: 'INCORRECT. Advising a customer how to avoid CTR thresholds constitutes illegal tipping off and conspiracy to structure.'
      },
      {
        id: 'opt-c',
        label: 'No action required because no single deposit exceeded $10,000.',
        isCorrect: false,
        rationale: 'INCORRECT. Structuring specifically targets patterns of sub-$10,000 deposits designed to evade reporting.'
      }
    ],
    regulatoryReference: 'Bank Secrecy Act 31 U.S.C. § 5324 & 31 C.F.R. § 1010.314',
    points: 100
  }
];
