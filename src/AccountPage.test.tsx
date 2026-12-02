// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AccountPage } from './AccountPage';
import { AuthSessionProvider, type AuthSessionValue } from './auth/AuthSession';
import { LanguageProvider } from './i18n';

afterEach(() => { cleanup(); vi.restoreAllMocks(); localStorage.clear(); });

function renderAccount(session: AuthSessionValue) {
  return render(<LanguageProvider><AuthSessionProvider value={session}><MemoryRouter initialEntries={['/account']}><Routes><Route path="/account" element={<AccountPage />} /></Routes></MemoryRouter></AuthSessionProvider></LanguageProvider>);
}

const baseSession: AuthSessionValue = {
  status: 'loading', user: null,
  getAccessToken: async () => null,
  signIn: vi.fn(),
  signOut: vi.fn(),
};

function wishlistResponse(items: unknown[]) {
  return { ok: true, status: 200, json: async () => ({ items }) } as Response;
}

describe('AccountPage', () => {
  it('shows loading without exposing account data before session resolves', () => {
    renderAccount(baseSession);
    expect(screen.getByRole('status').textContent).toContain('Đang tải tài khoản');
    expect(screen.queryByText(/Trần Minh Quân|quanquan@gmail.com/)).toBeNull();
  });

  it('sends anonymous users to sign in with the local account return path', async () => {
    const signIn = vi.fn();
    renderAccount({ ...baseSession, status: 'anonymous', signIn });
    await waitFor(() => expect(signIn).toHaveBeenCalledWith('/account'));
    expect(screen.getByRole('status').textContent).toContain('Đang chuyển đến đăng nhập');
  });

  it('shows wishlist without requesting price alerts and hides unsupported cards', async () => {
    const getAccessToken = vi.fn(async () => 'opaque-test-token');
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => wishlistResponse([
        { productId: 12, slug: 'one', name: 'One', imageUrl: null, createdAtUtc: '2026-01-01' },
        { productId: 13, slug: 'two', name: 'Two', imageUrl: null, createdAtUtc: '2026-01-02' },
      ]));
    vi.stubGlobal('fetch', fetchMock);
    renderAccount({ ...baseSession, status: 'authenticated', user: { id: 'u1', displayName: 'Mai Nguyen', email: 'mai@example.test' }, getAccessToken });
    expect(screen.getByRole('heading', { name: 'Xin chào, Mai Nguyen' })).toBeTruthy();
    expect(screen.getByText('mai@example.test')).toBeTruthy();
    await waitFor(() => expect(screen.getAllByText('2').length).toBeGreaterThan(0));
    expect(screen.getByText('2 sản phẩm')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Sản phẩm yêu thích/ })).toBeTruthy();
    expect(screen.queryByText('Theo dõi giá')).toBeNull();
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(String(fetchMock.mock.calls[0][0])).toContain('/wishlist');
    expect(screen.queryByText('Lịch sử xem')).toBeNull();
    expect(getAccessToken).toHaveBeenCalledOnce();
  });

  it('delegates sign out to AuthSession', () => {
    const signOut = vi.fn();
    renderAccount({ ...baseSession, status: 'authenticated', user: { id: 'u1', displayName: 'Mai Nguyen', email: 'mai@example.test' }, signOut });
    fireEvent.click(screen.getByRole('button', { name: /Đăng xuất khỏi tài khoản/ }));
    expect(signOut).toHaveBeenCalledOnce();
  });

  it('localizes the live wishlist count in English', async () => {
    localStorage.setItem('sogia-language', 'en');
    vi.stubGlobal('fetch', vi.fn(async () => wishlistResponse([{ productId: 12, slug: 'one', name: 'One', imageUrl: null, createdAtUtc: '2026-01-01' }])));
    renderAccount({ ...baseSession, status: 'authenticated', user: { id: 'u1', displayName: 'Mai Nguyen', email: 'mai@example.test' }, getAccessToken: async () => 'opaque-test-token' });
    expect(await screen.findByText('1 product')).toBeTruthy();
    expect(screen.queryByText(/alert/)).toBeNull();
  });

  it('shows a wishlist error when loading the saved products fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('network unavailable'); }));
    renderAccount({ ...baseSession, status: 'authenticated', user: { id: 'u1', displayName: 'Mai Nguyen', email: 'mai@example.test' }, getAccessToken: async () => 'opaque-test-token' });
    expect(await screen.findByText('Không thể tải số sản phẩm yêu thích.')).toBeTruthy();
    expect(screen.queryByText('Theo dõi giá')).toBeNull();
  });
});
