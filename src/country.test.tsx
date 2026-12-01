// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { CountryProvider } from './country';
import { LanguageProvider } from './i18n';
import { CountrySelection } from './components/CountrySelection';
import { getActiveCountries } from './countryApi';
import { TEST_COUNTRIES } from './testCountryData';

function renderPicker() {
  return render(<LanguageProvider><CountryProvider><CountrySelection /></CountryProvider></LanguageProvider>);
}

afterEach(() => {
  cleanup(); vi.restoreAllMocks(); localStorage.clear();
  vi.mocked(getActiveCountries).mockReset().mockResolvedValue(TEST_COUNTRIES);
});

describe('combined country and language selector', () => {
  it('defaults to VN and presents active countries and all supported languages in one dialog', async () => {
    renderPicker();
    const trigger = await screen.findByRole('button', { name: /Quốc gia Việt Nam, ngôn ngữ VI/ });
    expect(trigger.textContent).toContain('VN · VI');
    fireEvent.click(trigger);
    expect(screen.getByRole('dialog', { name: 'Quốc gia & Ngôn ngữ' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Việt Nam Danh mục/ }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: /Indonesia Danh mục/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Tiếng Việt/ }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: /English/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Bahasa Indonesia/ })).toBeTruthy();
  });

  it('selects and persists country independently from language', async () => {
    renderPicker();
    fireEvent.click(await screen.findByRole('button', { name: /Quốc gia Việt Nam/ }));
    fireEvent.click(screen.getByRole('button', { name: /Indonesia Danh mục/ }));
    await waitFor(() => expect(screen.getByRole('button', { name: /Quốc gia Indonesia, ngôn ngữ VI/ })).toBeTruthy());
    expect(localStorage.getItem('compareshop.country')).toBe('ID');
    expect(localStorage.getItem('sogia-language')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Quốc gia Indonesia/ }));
    fireEvent.click(screen.getByRole('button', { name: /English/ }));
    await waitFor(() => expect(screen.getByRole('button', { name: /Quốc gia Indonesia, ngôn ngữ EN/ })).toBeTruthy());
    expect(localStorage.getItem('compareshop.country')).toBe('ID');
    expect(localStorage.getItem('sogia-language')).toBe('en');
  });

  it('restores a valid saved country and leaves an unsupported saved country at VN', async () => {
    localStorage.setItem('compareshop.country', 'ID');
    const first = renderPicker();
    expect(await screen.findByRole('button', { name: /Quốc gia Indonesia/ })).toBeTruthy();
    first.unmount(); localStorage.setItem('compareshop.country', 'XX');
    renderPicker();
    expect(await screen.findByRole('button', { name: /Quốc gia Việt Nam/ })).toBeTruthy();
  });

  it('keeps the VN default while preserving the browser locale suggestion flow', async () => {
    vi.stubGlobal('navigator', { languages: ['id-ID'], language: 'id-ID' });
    renderPicker();
    expect(await screen.findByRole('button', { name: /Quốc gia Việt Nam/ })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Gợi ý quốc gia' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Dùng ID' }));
    await waitFor(() => expect(screen.getByRole('button', { name: /Quốc gia Indonesia/ })).toBeTruthy());
    expect(localStorage.getItem('compareshop.country')).toBe('ID');
  });

  it('keeps country selection usable and announces when local storage rejects the save', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('storage blocked'); });
    renderPicker();
    fireEvent.click(await screen.findByRole('button', { name: /Quốc gia Việt Nam/ }));
    fireEvent.click(screen.getByRole('button', { name: /Indonesia Danh mục/ }));
    await waitFor(() => expect(screen.getByRole('button', { name: /Quốc gia Indonesia/ })).toBeTruthy());
    expect(screen.getByRole('status').textContent).toContain('không lưu được');
  });

  it('keeps the page usable and offers a compact retry when country loading fails', async () => {
    vi.mocked(getActiveCountries).mockRejectedValueOnce(new Error('offline'));
    renderPicker();
    expect(await screen.findByRole('status')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Quốc gia VN, ngôn ngữ VI/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Thử lại' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Country selection is unavailable' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Thử lại' }));
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Thử lại' })).toBeNull());
    fireEvent.click(screen.getByRole('button', { name: /Quốc gia Việt Nam/ }));
    expect(screen.getByRole('button', { name: /Indonesia Danh mục/ })).toBeTruthy();
  });

  it('handles a one-country catalog without a broken or empty selector', async () => {
    vi.mocked(getActiveCountries).mockResolvedValueOnce([TEST_COUNTRIES[0]]);
    renderPicker();
    fireEvent.click(await screen.findByRole('button', { name: /Quốc gia Việt Nam/ }));
    expect(screen.getAllByRole('button', { name: /Danh mục sản phẩm/ })).toHaveLength(1);
  });

  it('supports opening, arrows, Enter, Escape, focus trapping and focus restoration', async () => {
    renderPicker();
    const trigger = await screen.findByRole('button', { name: /Quốc gia Việt Nam/ });
    fireEvent.keyDown(trigger, { key: 'Enter' });
    const close = screen.getByRole('button', { name: 'Đóng' });
    expect(document.activeElement).toBe(close);
    fireEvent.keyDown(close, { key: 'Tab', shiftKey: true });
    expect(document.activeElement?.textContent).toContain('ID');
    const options = screen.getAllByRole('button').filter(button => button.getAttribute('data-market-option') === 'true');
    options[0].focus(); fireEvent.keyDown(options[0], { key: 'ArrowDown' });
    expect(document.activeElement).toBe(options[1]);
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });
});
