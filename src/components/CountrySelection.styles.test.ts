/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import stylesheet from '../styles.css?inline';

describe('Country and language selector theme styles', () => {
  it('uses the existing surface token for the dialog and inline panels', () => {
    expect(stylesheet).toMatch(/\.market-language-dialog\s*\{[^}]*background:var\(--surface\)/);
    expect(stylesheet).toMatch(/\.market-language-error\s*\{[^}]*background:var\(--surface\)/);
    expect(stylesheet).toMatch(/\.market-language-suggestion\s*\{[^}]*background:var\(--surface\)/);
  });

  it('does not define a selector-specific dark palette', () => {
    expect(stylesheet).not.toMatch(/market-language-control\s*\{[^}]*--(?:primary|primary-soft|surface|border|muted|bg|fg)\s*:/);
    expect(stylesheet).not.toMatch(/:root\[data-theme="dark"\]\s*\.site-header:not\(\.auth-fixed-light\)\s*\{[^}]*--(?:primary|primary-soft|surface|border|muted|bg|fg)\s*:/);
  });
});
