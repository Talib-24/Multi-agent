import { ComplianceScenario } from '../../types/compliance';
import { SCENARIOS_1_TO_10 } from './scenarios1to10';
import { SCENARIOS_11_TO_20 } from './scenarios11to20';

export const ALL_COMPLIANCE_SCENARIOS: ComplianceScenario[] = [
  ...SCENARIOS_1_TO_10,
  ...SCENARIOS_11_TO_20
];

export function getScenarioById(id: string): ComplianceScenario | undefined {
  return ALL_COMPLIANCE_SCENARIOS.find((s) => s.id === id);
}

export function getScenariosByRegulator(regulator: string): ComplianceScenario[] {
  return ALL_COMPLIANCE_SCENARIOS.filter(
    (s) => s.primaryRegulator === regulator || s.secondaryRegulators?.includes(regulator as any)
  );
}

export function getScenariosByDomain(domain: string): ComplianceScenario[] {
  return ALL_COMPLIANCE_SCENARIOS.filter((s) => s.domain === domain);
}
