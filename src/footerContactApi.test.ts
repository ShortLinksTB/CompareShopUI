import { afterEach, describe, expect, it, vi } from 'vitest';
import { getFooterContactEmail } from './footerContactApi';
import { CONTACT_EMAIL } from './contactDetails';

vi.mock('./auth/runtimeConfig', () => ({ getApiBaseUrl: () => 'https://api.example.test/api/v1' }));

function jsonResponse(body: unknown, ok = true) {
  return { ok, json: vi.fn().mockResolvedValue(body) } as unknown as Response;
}

afterEach(() => vi.restoreAllMocks());

describe('getFooterContactEmail', () => {
  it('uses a valid email returned by the public site config endpoint', async () => {
    const fetcher = vi.fn().mockResolvedValue(jsonResponse({ footerContactEmail: 'qc-footer@example.com' }));
    await expect(getFooterContactEmail(fetcher as typeof fetch)).resolves.toBe('qc-footer@example.com');
    expect(fetcher).toHaveBeenCalledWith('https://api.example.test/api/v1/public/site-config', expect.objectContaining({ signal: expect.any(AbortSignal) }));
  });

  it.each([
    ['null', { footerContactEmail: null }],
    ['empty', { footerContactEmail: '  ' }],
    ['invalid', { footerContactEmail: 'not-an-email' }],
  ])('uses the fixed fallback for %s configuration', async (_label, body) => {
    await expect(getFooterContactEmail(vi.fn().mockResolvedValue(jsonResponse(body)) as typeof fetch)).resolves.toBe(CONTACT_EMAIL);
  });

  it('uses the fixed fallback when the request fails', async () => {
    await expect(getFooterContactEmail(vi.fn().mockRejectedValue(new Error('network')) as typeof fetch)).resolves.toBe(CONTACT_EMAIL);
  });

  it('uses the fixed fallback for an unsuccessful response', async () => {
    await expect(getFooterContactEmail(vi.fn().mockResolvedValue(jsonResponse({}, false)) as typeof fetch)).resolves.toBe(CONTACT_EMAIL);
  });
});
