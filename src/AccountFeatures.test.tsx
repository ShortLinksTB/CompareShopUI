// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { AuthSessionProvider } from './auth/AuthSession';
import { CountryProvider } from './country';
import { LanguageProvider } from './i18n';
import stylesheet from './styles.css?inline';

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
    expect(screen.getByText('Lỗi 404')).toBeTruthy();
    expect(screen.getByRole('search')).toBeTruthy();
    expect(screen.getByRole('img', { name: '404' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Danh mục phổ biến/ })).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /Sản phẩm nổi bật/ }).some(link => link.getAttribute('href') === '/search')).toBe(true);
    expect(screen.getAllByRole('link', { name: /Blog/ }).some(link => link.getAttribute('href') === '/blog')).toBe(true);
    expect(screen.queryByRole('link', { name: 'Đăng nhập' })).toBeNull();
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(fetchMock.mock.calls.flatMap(([input]) => [String(input)])
      .some(url => /auth\.sogia\.shop|\/wishlist(?:\?|$)/i.test(url))).toBe(false);
  });

  it('keeps sign-in and wishlist routes available when explicitly enabled', () => {
    renderAt('/login', true);
    expect(screen.getByRole('button', { name: 'Đăng nhập' })).toBeTruthy();
  });

  it('styles the approved 404 layout for dark theme and mobile stacking', () => {
    expect(stylesheet).toMatch(/:root\[data-theme="dark"\] \.account-features-not-found-page/);
    expect(stylesheet).toMatch(/prefers-color-scheme:dark[\s\S]*?\.account-features-not-found-page/);
    expect(stylesheet).toMatch(/@media\(max-width:700px\)[\s\S]*?\.account-features-not-found-grid\{grid-template-columns:1fr/);
  });
});
