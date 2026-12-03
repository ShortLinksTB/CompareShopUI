// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ComplaintPage } from './ComplaintPage';
import { submitComplaint } from './complaintApi';

vi.mock('./auth/runtimeConfig', () => ({ getApiBaseUrl: () => 'https://api.example.test/api/v1' }));

function renderPage() {
  return render(<MemoryRouter><ComplaintPage /></MemoryRouter>);
}

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('ComplaintPage', () => {
  it('renders the complaint form in wireframe field order and contact details', () => {
    renderPage();
    const names = [...document.querySelectorAll('.complaint-field label')].map(label => label.textContent);
    expect(names).toEqual(['Họ và tên *', 'Email *', 'URL liên quan', 'Nội dung yêu cầu *']);
    expect(screen.getByRole('heading', { name: 'Gửi khiếu nại hoặc yêu cầu gỡ nội dung' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'baothai0225@gmail.com' }).getAttribute('href')).toBe('mailto:baothai0225@gmail.com');
  });

  it('shows loading while sending, then confirms only a valid 202 reference', async () => {
    let resolveResponse!: (response: Response) => void;
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>(resolve => { resolveResponse = resolve; })));
    renderPage();
    fireEvent.change(screen.getByLabelText('Họ và tên *'), { target: { value: 'Nguyễn An' } });
    fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'an@example.com' } });
    fireEvent.change(screen.getByLabelText('Nội dung yêu cầu *'), { target: { value: 'Vui lòng xem nội dung này.' } });
    fireEvent.click(document.querySelector('input[name="consent"]')!);
    fireEvent.click(screen.getByRole('button', { name: 'Gửi yêu cầu' }));
    expect(await screen.findByRole('status')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Đang gửi…' }).hasAttribute('disabled')).toBe(true);
    resolveResponse(new Response(JSON.stringify({ referenceId: 'ref-123' }), { status: 202 }));
    expect(await screen.findByText('ref-123')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toContain('Đã tiếp nhận yêu cầu');
    expect(JSON.parse(vi.mocked(fetch).mock.calls[0][1]?.body as string)).toMatchObject({
      fullName: 'Nguyễn An', email: 'an@example.com', relatedUrl: null, consent: true,
      consentPolicyVersion: '1.0', website: '',
    });
  });

  it.each([
    ['400', () => Promise.resolve(new Response('{}', { status: 400 }))],
    ['network', () => Promise.reject(new Error('offline'))],
    ['invalid 202 body', () => Promise.resolve(new Response('{}', { status: 202 }))],
  ])('shows recoverable error for %s without success state', async (_label, fetchImplementation) => {
    vi.stubGlobal('fetch', vi.fn(fetchImplementation));
    renderPage();
    fireEvent.change(screen.getByLabelText('Họ và tên *'), { target: { value: 'Nguyễn An' } });
    fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'an@example.com' } });
    fireEvent.change(screen.getByLabelText('Nội dung yêu cầu *'), { target: { value: 'Nội dung.' } });
    fireEvent.click(document.querySelector('input[name="consent"]')!);
    fireEvent.click(screen.getByRole('button', { name: 'Gửi yêu cầu' }));
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(screen.queryByText('Đã tiếp nhận yêu cầu')).toBeNull();
  });

  it('does not send when required fields or consent are missing', () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Gửi yêu cầu' }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Họ và tên *').hasAttribute('required')).toBe(true);
  });
});

describe('complaintApi', () => {
  it('posts the public contract and returns the opaque reference', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ referenceId: 'opaque' }), { status: 202 })));
    await expect(submitComplaint({ fullName: 'An', email: 'an@example.com', relatedUrl: null, content: 'Yêu cầu', consent: true, consentPolicyVersion: '1.0', website: '' })).resolves.toBe('opaque');
    expect(fetch).toHaveBeenCalledWith('https://api.example.test/api/v1/public/complaints', expect.objectContaining({ method: 'POST' }));
  });

  it('rejects non-202 and malformed success responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(new Response('{}', { status: 400 })).mockResolvedValueOnce(new Response('{}', { status: 202 })));
    const payload = { fullName: 'An', email: 'an@example.com', relatedUrl: null, content: 'Yêu cầu', consent: true as const, consentPolicyVersion: '1.0', website: '' as const };
    await expect(submitComplaint(payload)).rejects.toThrow();
    await expect(submitComplaint(payload)).rejects.toThrow('Phản hồi không hợp lệ');
  });
});
