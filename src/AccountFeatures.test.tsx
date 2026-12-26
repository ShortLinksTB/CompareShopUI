// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { AuthSessionProvider } from './auth/AuthSession';
import { CountryProvider } from './country';
import { LanguageProvider } from './i18n';

function renderAt(path: string, enabled: boolean) {
  window.__APP_CONFIG__ = { API_BASE_URL: 'https://api-compareshop-dev.devivu.fun/api/v1', AUTH_API_URL: 'https://auth.sogia.shop/api/v1', ACCOUNT_FEATURES_ENABLED: enabled };
  window.history.replaceState({}, '', path);
  const fetchMock = vi.fn(async (_input: RequestInfo | URL) => ({ ok: true, status: 200, json: async () => ({}) }) as Response);
  vi.stubGlobal('fetch', fetchMock);
  render(<CountryProvider><LanguageProvider><AuthSessionProvider><BrowserRouter><App /></BrowserRouter></AuthSessionProvider></LanguageProvider></CountryProvider>);
  return fetchMock;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.__APP_CONFIG__ = { API_BASE_URL: 'https://api-compareshop-dev.devivu.fun/api/v1', ACCOUNT_FEATURES_ENABLED: true };
  window.history.replaceState({}, '', '/');
});

describe('account feature flag', () => {
  it.each(['/login', '/register', '/verify-email', '/forgot-password', '/account', '/wishlist'])('shows not-found at %s and makes no auth or wishlist request while disabled', async path => {
    const fetchMock = renderAt(path, false);
    expect(screen.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Đăng nhập' })).toBeNull();
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(fetchMock.mock.calls.flatMap(([input]) => [String(input)])
      .some(url => /auth\.sogia\.shop|\/wishlist(?:\?|$)/i.test(url))).toBe(false);
  });

  it('keeps sign-in and wishlist routes available when explicitly enabled', () => {
    renderAt('/login', true);
    expect(screen.getByRole('button', { name: 'Đăng nhập' })).toBeTruthy();
  });
});
