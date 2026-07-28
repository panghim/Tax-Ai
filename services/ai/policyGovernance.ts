import { ChatResponse } from '../../types';
import {
  PolicySourceMetadata,
  TaxSensitiveOutput,
  validateTaxSensitiveOutput,
} from '../../framework/policySources';

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface TaxAdviceGovernanceOptions {
  jurisdiction?: string;
  generatedAt?: string;
  groundingSources?: GroundingSource[];
  verifiedPolicySources?: PolicySourceMetadata[];
  disclaimer?: string;
}

export const TAX_ADVICE_DISCLAIMER =
  'Tax AI output is for collaboration and review only. A qualified human reviewer must verify official tax policy before filing, payment, or client delivery.';

const createUnverifiedPolicySource = (
  source: GroundingSource,
  index: number,
  generatedAt: string,
  jurisdiction: string,
): PolicySourceMetadata => ({
  id: `grounding-${index + 1}`,
  title: source.title,
  issuer: 'AI grounding source',
  jurisdiction,
  sourceType: 'professional-guidance',
  uri: source.uri,
  retrievedAt: generatedAt,
  verificationStatus: 'unverified',
});

export const createTaxAdviceGovernance = (
  text: string,
  options: TaxAdviceGovernanceOptions = {},
): NonNullable<ChatResponse['governance']> => {
  const generatedAt = options.generatedAt ?? new Date().toISOString();
  const jurisdiction = options.jurisdiction ?? 'CN';
  const policySources =
    options.verifiedPolicySources ??
    (options.groundingSources ?? []).map((source, index) =>
      createUnverifiedPolicySource(source, index, generatedAt, jurisdiction),
    );

  const taxSensitiveOutput: TaxSensitiveOutput<string> = {
    value: text,
    generatedAt,
    jurisdiction,
    requiresHumanReview: true,
    disclaimer: options.disclaimer ?? TAX_ADVICE_DISCLAIMER,
    policySources,
  };

  const validationIssues = validateTaxSensitiveOutput(taxSensitiveOutput);

  return {
    taxSensitiveOutput,
    validationIssues,
    productionReady: validationIssues.length === 0,
  };
};
