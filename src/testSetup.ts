import { vi } from 'vitest';

vi.stubEnv('VITE_API_BASE_URL', 'https://api-compareshop-dev.devivu.fun/api/v1');

if (typeof window !== 'undefined') {
  Object.defineProperty(window, '__APP_CONFIG__', {
    configurable: true,
    writable: true,
    value: { API_BASE_URL: 'https://api-compareshop-dev.devivu.fun/api/v1', ACCOUNT_FEATURES_ENABLED: true },
  });
} else {
  vi.stubGlobal('window', { __APP_CONFIG__: { API_BASE_URL: 'https://api-compareshop-dev.devivu.fun/api/v1', ACCOUNT_FEATURES_ENABLED: true } });
}

vi.mock('./countryApi', async () => {
  const actual = await vi.importActual<typeof import('./countryApi')>('./countryApi');
  return {
    ...actual,
    getActiveCountries: vi.fn(async () => [
      { id: 1, code: 'VN', name: 'Vietnam' },
      { id: 2, code: 'ID', name: 'Indonesia' },
    ]),
  };
});
