// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { areAccountFeaturesEnabled, getApiBaseUrl } from './runtimeConfig';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  window.__APP_CONFIG__ = { API_BASE_URL: 'https://runtime.example/api/v1' };
});

describe('getApiBaseUrl', () => {
  it('uses and normalizes the runtime URL', () => {
    window.__APP_CONFIG__ = { API_BASE_URL: ' https://runtime.example/api/v1/// ' };
    vi.stubEnv('VITE_API_BASE_URL', 'https://local.example/api/v1');

    expect(getApiBaseUrl()).toBe('https://runtime.example/api/v1');
  });

  it('uses the local Vite URL when runtime config is empty', () => {
    window.__APP_CONFIG__ = { API_BASE_URL: '  ' };
    vi.stubEnv('VITE_API_BASE_URL', ' https://local.example/api/v1/ ');

    expect(getApiBaseUrl()).toBe('https://local.example/api/v1');
  });

  it('logs and throws a clear error when no URL is configured', () => {
    window.__APP_CONFIG__ = {};
    vi.stubEnv('VITE_API_BASE_URL', ' ');
    const logger = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(getApiBaseUrl).toThrow('Dịch vụ chưa được cấu hình');
    expect(logger).toHaveBeenCalledWith('Dịch vụ chưa được cấu hình', expect.any(Error));
  });
});

describe('areAccountFeaturesEnabled', () => {
  it('defaults to disabled when runtime and local config are absent', () => {
    window.__APP_CONFIG__ = {};
    vi.stubEnv('VITE_ACCOUNT_FEATURES_ENABLED', '');
    expect(areAccountFeaturesEnabled()).toBe(false);
  });

  it('uses runtime config as the source of truth', () => {
    window.__APP_CONFIG__ = { ACCOUNT_FEATURES_ENABLED: false };
    vi.stubEnv('VITE_ACCOUNT_FEATURES_ENABLED', 'true');
    expect(areAccountFeaturesEnabled()).toBe(false);
    window.__APP_CONFIG__ = { ACCOUNT_FEATURES_ENABLED: true };
    expect(areAccountFeaturesEnabled()).toBe(true);
  });

  it('supports opting in for local Vite runs', () => {
    window.__APP_CONFIG__ = {};
    vi.stubEnv('VITE_ACCOUNT_FEATURES_ENABLED', 'true');
    expect(areAccountFeaturesEnabled()).toBe(true);
  });
});
