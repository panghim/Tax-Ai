import { describe, expect, it } from 'vitest';
import {
  isTaxSensitiveOutputProductionReady,
  PolicySourceMetadata,
  TaxSensitiveOutput,
  validateTaxSensitiveOutput,
} from './policySources';

const verifiedSource: PolicySourceMetadata = {
  id: 'policy-cn-vat-001',
  title: 'Example VAT authority guidance',
  issuer: 'Example Tax Authority',
  jurisdiction: 'CN',
  sourceType: 'tax-authority-guidance',
  uri: 'https://example.gov.cn/policies/vat-001',
  retrievedAt: '2026-07-01T00:00:00Z',
  verificationStatus: 'verified',
  publishedAt: '2026-01-01',
  effectiveFrom: '2026-01-01',
};

const createOutput = (
  source: PolicySourceMetadata = verifiedSource,
): TaxSensitiveOutput<{ rate: number }> => ({
  value: { rate: 0.06 },
  generatedAt: '2026-07-08T00:00:00Z',
  jurisdiction: 'CN',
  requiresHumanReview: true,
  disclaimer: 'Prototype output. Confirm with a qualified tax professional.',
  policySources: [source],
});

describe('validateTaxSensitiveOutput', () => {
  it('accepts a current, verified source with explicit human review', () => {
    expect(validateTaxSensitiveOutput(createOutput())).toEqual([]);
    expect(isTaxSensitiveOutputProductionReady(createOutput())).toBe(true);
  });

  it('rejects outputs without policy sources', () => {
    const output = { ...createOutput(), policySources: [] };

    expect(validateTaxSensitiveOutput(output)).toContainEqual(
      expect.objectContaining({ code: 'missing_sources' }),
    );
  });

  it('rejects unverified policy sources', () => {
    const output = createOutput({
      ...verifiedSource,
      verificationStatus: 'unverified',
    });

    expect(validateTaxSensitiveOutput(output)).toContainEqual(
      expect.objectContaining({ code: 'source_not_verified' }),
    );
  });

  it('rejects insecure source URLs', () => {
    const output = createOutput({
      ...verifiedSource,
      uri: 'http://example.gov.cn/policies/vat-001',
    });

    expect(validateTaxSensitiveOutput(output)).toContainEqual(
      expect.objectContaining({ code: 'invalid_source_uri' }),
    );
  });

  it('rejects sources from a different jurisdiction', () => {
    const output = createOutput({ ...verifiedSource, jurisdiction: 'US-CA' });

    expect(validateTaxSensitiveOutput(output)).toContainEqual(
      expect.objectContaining({ code: 'jurisdiction_mismatch' }),
    );
  });

  it('rejects stale source retrieval dates', () => {
    const output = createOutput({
      ...verifiedSource,
      retrievedAt: '2024-01-01T00:00:00Z',
    });

    expect(
      validateTaxSensitiveOutput(output, { maxSourceAgeDays: 180 }),
    ).toContainEqual(expect.objectContaining({ code: 'source_stale' }));
  });

  it('rejects policies outside their effective window', () => {
    const output = createOutput({
      ...verifiedSource,
      effectiveTo: '2026-06-30',
    });

    expect(validateTaxSensitiveOutput(output)).toContainEqual(
      expect.objectContaining({ code: 'source_not_effective' }),
    );
  });

  it('rejects missing disclaimers', () => {
    const output = { ...createOutput(), disclaimer: '   ' };

    expect(validateTaxSensitiveOutput(output)).toContainEqual(
      expect.objectContaining({ code: 'missing_disclaimer' }),
    );
  });
});
