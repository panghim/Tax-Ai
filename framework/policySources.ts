export type PolicySourceType =
  | 'legislation'
  | 'tax-authority-guidance'
  | 'court-decision'
  | 'professional-guidance';

export type PolicySourceVerificationStatus =
  | 'verified'
  | 'unverified'
  | 'superseded';

export interface PolicySourceMetadata {
  id: string;
  title: string;
  issuer: string;
  jurisdiction: string;
  sourceType: PolicySourceType;
  uri: string;
  retrievedAt: string;
  verificationStatus: PolicySourceVerificationStatus;
  publishedAt?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
}

export interface TaxSensitiveOutput<TValue> {
  value: TValue;
  generatedAt: string;
  jurisdiction: string;
  requiresHumanReview: true;
  disclaimer: string;
  policySources: PolicySourceMetadata[];
}

export type PolicySourceValidationCode =
  | 'human_review_required'
  | 'jurisdiction_mismatch'
  | 'missing_disclaimer'
  | 'missing_sources'
  | 'invalid_source_uri'
  | 'invalid_source_date'
  | 'source_not_verified'
  | 'source_stale'
  | 'source_not_effective';

export interface PolicySourceValidationIssue {
  code: PolicySourceValidationCode;
  message: string;
  sourceId?: string;
}

export interface PolicySourceValidationOptions {
  asOf?: string;
  maxSourceAgeDays?: number;
}

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const parseDate = (value: string): number | undefined => {
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? undefined : timestamp;
};

const isSecureUri = (value: string): boolean => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

export const validateTaxSensitiveOutput = <TValue>(
  output: TaxSensitiveOutput<TValue>,
  options: PolicySourceValidationOptions = {},
): PolicySourceValidationIssue[] => {
  const issues: PolicySourceValidationIssue[] = [];
  const asOf = parseDate(options.asOf ?? output.generatedAt);
  const maxSourceAgeDays = options.maxSourceAgeDays ?? 365;

  if (output.requiresHumanReview !== true) {
    issues.push({
      code: 'human_review_required',
      message: 'Tax-sensitive outputs must require human review.',
    });
  }

  if (!output.disclaimer.trim()) {
    issues.push({
      code: 'missing_disclaimer',
      message: 'Tax-sensitive outputs must include a disclaimer.',
    });
  }

  if (output.policySources.length === 0) {
    issues.push({
      code: 'missing_sources',
      message: 'At least one verified policy source is required.',
    });
  }

  for (const source of output.policySources) {
    if (source.jurisdiction !== output.jurisdiction) {
      issues.push({
        code: 'jurisdiction_mismatch',
        message: 'Policy source jurisdiction must match the output jurisdiction.',
        sourceId: source.id,
      });
    }

    if (!isSecureUri(source.uri)) {
      issues.push({
        code: 'invalid_source_uri',
        message: 'Policy source URI must be a valid HTTPS URL.',
        sourceId: source.id,
      });
    }

    const retrievedAt = parseDate(source.retrievedAt);
    if (retrievedAt === undefined || asOf === undefined) {
      issues.push({
        code: 'invalid_source_date',
        message: 'Generated and retrieval dates must be valid date strings.',
        sourceId: source.id,
      });
    } else if (
      retrievedAt > asOf ||
      asOf - retrievedAt > maxSourceAgeDays * DAY_IN_MS
    ) {
      issues.push({
        code: 'source_stale',
        message: 'Policy source must be retrieved recently and not in the future.',
        sourceId: source.id,
      });
    }

    if (source.verificationStatus !== 'verified') {
      issues.push({
        code: 'source_not_verified',
        message: 'Policy source must be independently verified.',
        sourceId: source.id,
      });
    }

    const effectiveFrom = source.effectiveFrom
      ? parseDate(source.effectiveFrom)
      : undefined;
    const effectiveTo = source.effectiveTo
      ? parseDate(source.effectiveTo)
      : undefined;

    if (
      (source.effectiveFrom && effectiveFrom === undefined) ||
      (source.effectiveTo && effectiveTo === undefined)
    ) {
      issues.push({
        code: 'invalid_source_date',
        message: 'Policy effective dates must be valid date strings.',
        sourceId: source.id,
      });
    } else if (
      asOf !== undefined &&
      ((effectiveFrom !== undefined && asOf < effectiveFrom) ||
        (effectiveTo !== undefined && asOf > effectiveTo))
    ) {
      issues.push({
        code: 'source_not_effective',
        message: 'Policy source must be effective when the output is generated.',
        sourceId: source.id,
      });
    }
  }

  return issues;
};

export const isTaxSensitiveOutputProductionReady = <TValue>(
  output: TaxSensitiveOutput<TValue>,
  options?: PolicySourceValidationOptions,
): boolean => validateTaxSensitiveOutput(output, options).length === 0;
