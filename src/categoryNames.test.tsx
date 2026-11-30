// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { categoryName } from './categoryNames';
import { LanguageProvider, useLanguage } from './i18n';

describe('categoryName', () => {
  it.each([
    ['vi', 'Điện tử & công nghệ'],
    ['en', 'Electronics & technology'],
    ['id', 'Elektronik & teknologi'],
  ] as const)('returns the %s name for a known category', (language, expected) => {
    expect(categoryName('electronics', language, 'API category')).toBe(expected);
  });

  it('uses the API name when the slug or language has no translation', () => {
    expect(categoryName('not-in-dictionary', 'en', 'API category')).toBe('API category');
    expect(categoryName('electronics', 'unsupported' as 'en', 'API category')).toBe('API category');
  });

  it('updates the displayed category immediately when the language changes', () => {
    function CategoryLabel() {
      const { language, setLanguage } = useLanguage();
      return <>
        <output>{categoryName('electronics', language, 'API category')}</output>
        <button onClick={() => setLanguage('id')}>Bahasa Indonesia</button>
      </>;
    }

    render(<LanguageProvider><CategoryLabel /></LanguageProvider>);
    expect(screen.getByText('Điện tử & công nghệ')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Bahasa Indonesia' }));
    expect(screen.getByText('Elektronik & teknologi')).toBeTruthy();
  });
});
