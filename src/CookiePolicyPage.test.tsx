// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CookiePolicyPage } from './CookiePolicyPage';

afterEach(cleanup);

describe('CookiePolicyPage', () => {
  it('renders the approved policy sections, inventory table, and contact link', () => {
    render(<MemoryRouter><CookiePolicyPage /></MemoryRouter>);

    expect(screen.getByRole('heading', { name: 'Chính sách cookie', level: 1 })).toBeTruthy();
    expect(screen.getAllByText('Phiên bản 1.0 · Cập nhật ngày 02-12-2026')).toHaveLength(2);
    for (const heading of ['Tổng quan', 'Cookie và lưu trữ trình duyệt', 'Quản lý hoặc từ chối cookie', 'Liên hệ về cookie']) {
      expect(screen.getByRole('heading', { name: heading })).toBeTruthy();
    }
    const table = screen.getByRole('table');
    expect(within(table).getByText('__Secure-CS-Refresh')).toBeTruthy();
    expect(within(table).getByText('compareshop.country')).toBeTruthy();
    expect(within(table).getByText('compareshop:article-view:<slug>:<YYYY-MM-DD>')).toBeTruthy();
    expect(within(table).getByText('Cloudflare Insights / RUM')).toBeTruthy();
    expect(within(table).getByText('Google Fonts')).toBeTruthy();
    expect(screen.getByText(/Website hiện chưa có công cụ từ chối hoặc thu hồi lựa chọn riêng/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'trang Liên hệ' }).getAttribute('href')).toBe('/lien-he');
    expect(document.body.textContent).not.toContain('[CẦN OWNER ĐIỀN');
  });

  it('provides the documented table scroll region and all in-page navigation targets', () => {
    render(<MemoryRouter><CookiePolicyPage /></MemoryRouter>);

    expect(screen.getByRole('region', { name: 'Bảng cookie, cuộn ngang trên màn hình nhỏ' })).toBeTruthy();
    for (const id of ['tong-quan', 'danh-sach-cookie', 'quan-ly-lua-chon', 'lien-he-cookie']) {
      expect(document.getElementById(id)).toBeTruthy();
      expect(screen.getByRole('link', { name: ({ 'tong-quan': 'Tổng quan', 'danh-sach-cookie': 'Cookie và lưu trữ', 'quan-ly-lua-chon': 'Quản lý lựa chọn', 'lien-he-cookie': 'Liên hệ' } as Record<string, string>)[id] }).getAttribute('href')).toBe(`#${id}`);
    }
  });
});
