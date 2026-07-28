import { describe, expect, it } from 'vitest';
import { PolicySourceMetadata } from '../../framework/policySources';
import { createTaxAdviceGovernance } from './policyGovernance';

const verifiedSource: PolicySourceMetadata = {
  id: 'sat-vat-small-business-2023',
  title: 'Small-scale taxpayer VAT reduction guidance',
  issuer: 'State Taxation Administration',
  jurisdiction: 'CN',
  sourceType: 'tax-authority-guidance',
  uri: 'https://www.chinatax.gov.cn/chinatax/n359/c5183540/content.html',
  retrievedAt: '2026-07-01',
  publishedAt: '2023-01-09',
  effectiveFrom: '2023-01-01',
  verificationStatus: 'verified',
};

describe('createTaxAdviceGovernance', () => {
  it('marks AI grounding sources as unverified by default', () => {
    const governance = createTaxAdviceGovernance('Mock advice', {
      generatedAt: '2026-07-27',
      groundingSources: [
        {
          title: 'Search result',
          uri: 'https://example.com/search-result',
        },
      ],
    });

    expect(governance.productionReady).toBe(false);
    expect(governance.validationIssues).toContainEqual(
      expect.objectContaining({
        code: 'source_not_verified',
        sourceId: 'grounding-1',
      }),
    );
  });

  it('accepts explicitly verified policy sources', () => {
    const governance = createTaxAdviceGovernance('Reviewed advice', {
      generatedAt: '2026-07-27',
      verifiedPolicySources: [verifiedSource],
    });

    expect(governance.productionReady).toBe(true);
    expect(governance.validationIssues).toEqual([]);
  });

  it('keeps missing sources out of production readiness', () => {
    const governance = createTaxAdviceGovernance('Unsourced advice', {
      generatedAt: '2026-07-27',
    });

    expect(governance.productionReady).toBe(false);
    expect(governance.validationIssues).toContainEqual(
      expect.objectContaining({ code: 'missing_sources' }),
    );
  });
});
