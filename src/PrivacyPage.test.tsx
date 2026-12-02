// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { PrivacyPage } from './PrivacyPage';

describe('PrivacyPage', () => {
  it('renders the approved policy content and table of contents', () => {
    render(<MemoryRouter initialEntries={['/chinh-sach-bao-mat']}><PrivacyPage /></MemoryRouter>);
    expect(screen.getAllByRole('heading', { name: 'Chính sách quyền riêng tư' }).length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: 'Mục lục chính sách' }).querySelectorAll('a')).toHaveLength(7);
    expect(screen.getByText(/SoGia hiện chưa cung cấp tính năng cảnh báo giá/)).toBeTruthy();
    expect(screen.getByText(/SoGia hiện không có kênh riêng để tiếp nhận tài liệu cá nhân/)).toBeTruthy();
    expect(screen.getByText(/vendor\/vùng xử lý, căn cứ từng mục đích, retention\/xóa/)).toBeTruthy();
    expect(document.body.textContent).not.toContain('[CẦN OWNER ĐIỀN');
  });

  it('links the privacy contact and cookie policy', () => {
    render(<MemoryRouter><PrivacyPage /></MemoryRouter>);
    expect(screen.getAllByRole('link', { name: 'baothai0225@gmail.com' })[0].getAttribute('href')).toBe('mailto:baothai0225@gmail.com');
    expect(screen.getAllByRole('link', { name: 'Chính sách cookie' }).every(link => link.getAttribute('href') === '/chinh-sach-cookie')).toBe(true);
  });

});
