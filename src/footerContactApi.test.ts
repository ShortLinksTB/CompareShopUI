import { afterEach, describe, expect, it, vi } from 'vitest';
import { getFooterSiteConfig } from './footerContactApi';
import { CONTACT_EMAIL } from './contactDetails';

vi.mock('./auth/runtimeConfig', () => ({ getApiBaseUrl: () => 'https://api.example.test/api/v1' }));

function jsonResponse(body: unknown, ok = true) {
  return { ok, json: vi.fn().mockResolvedValue(body) } as unknown as Response;
}

afterEach(() => vi.restoreAllMocks());

describe('getFooterSiteConfig', () => {
  it('reads email and social links from one public site config request', async () => {
    const socialLinks = { facebook: 'https://facebook.com/shop', instagram: 'https://instagram.com/shop', linkedin: 'https://linkedin.com/company/shop' };
    const fetcher = vi.fn().mockResolvedValue(jsonResponse({ footerContactEmail: 'qc-footer@example.com', footerSocialLinks: socialLinks }));
    await expect(getFooterSiteConfig(fetcher as typeof fetch)).resolves.toEqual({ contactEmail: 'qc-footer@example.com', socialLinks });
    expect(fetcher).toHaveBeenCalledWith('https://api.example.test/api/v1/public/site-config', expect.objectContaining({ signal: expect.any(AbortSignal) }));
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['null', { footerContactEmail: null }],
    ['empty', { footerContactEmail: '  ' }],
    ['invalid', { footerContactEmail: 'not-an-email' }],
  ])('uses the fixed fallback for %s configuration', async (_label, body) => {
    await expect(getFooterSiteConfig(vi.fn().mockResolvedValue(jsonResponse(body)) as typeof fetch)).resolves.toMatchObject({ contactEmail: CONTACT_EMAIL });
  });

  it('drops missing, empty, malformed and non-HTTPS social URLs while preserving the email', async () => {
    const result = await getFooterSiteConfig(vi.fn().mockResolvedValue(jsonResponse({
      footerContactEmail: 'configured@example.com',
      footerSocialLinks: { facebook: null, instagram: '', linkedin: 'javascript:alert(1)', extra: 'https://example.com' },
    })) as typeof fetch);
    expect(result).toEqual({ contactEmail: 'configured@example.com', socialLinks: { facebook: null, instagram: null, linkedin: null } });
    await expect(getFooterSiteConfig(vi.fn().mockResolvedValue(jsonResponse({
      footerSocialLinks: { facebook: 'https://[invalid', instagram: 'http://instagram.com/shop', linkedin: 'https://linkedin.com/shop' },
    })) as typeof fetch)).resolves.toMatchObject({ socialLinks: { facebook: null, instagram: null, linkedin: 'https://linkedin.com/shop' } });
  });

  it('uses email fallback and empty social links when the key is absent or request fails', async () => {
    await expect(getFooterSiteConfig(vi.fn().mockResolvedValue(jsonResponse({})) as typeof fetch)).resolves.toEqual({ contactEmail: CONTACT_EMAIL, socialLinks: { facebook: null, instagram: null, linkedin: null } });
    await expect(getFooterSiteConfig(vi.fn().mockRejectedValue(new Error('network')) as typeof fetch)).resolves.toEqual({ contactEmail: CONTACT_EMAIL, socialLinks: { facebook: null, instagram: null, linkedin: null } });
    await expect(getFooterSiteConfig(vi.fn().mockResolvedValue(jsonResponse({}, false)) as typeof fetch)).resolves.toEqual({ contactEmail: CONTACT_EMAIL, socialLinks: { facebook: null, instagram: null, linkedin: null } });
  });

  it('returns empty social links when the request times out', async () => {
    vi.useFakeTimers();
    const fetcher = vi.fn((_input: RequestInfo | URL, init?: RequestInit) => new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
    }));
    const result = getFooterSiteConfig(fetcher as typeof fetch);
    await vi.advanceTimersByTimeAsync(3000);
    await expect(result).resolves.toEqual({ contactEmail: CONTACT_EMAIL, socialLinks: { facebook: null, instagram: null, linkedin: null } });
    vi.useRealTimers();
  });
});
