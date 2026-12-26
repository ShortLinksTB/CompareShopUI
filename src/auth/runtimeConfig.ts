export interface PublicRuntimeConfig {
  API_BASE_URL?: string;
  AUTH_API_URL?: string;
  TURNSTILE_ENABLED?: boolean;
  TURNSTILE_SITE_KEY?: string;
  AUTH_MOCK_ENABLED?: boolean;
  ACCOUNT_FEATURES_ENABLED?: boolean;
}

export function areAccountFeaturesEnabled(): boolean {
  const runtimeValue = typeof window === 'undefined' ? undefined : window.__APP_CONFIG__?.ACCOUNT_FEATURES_ENABLED;
  return runtimeValue ?? import.meta.env.VITE_ACCOUNT_FEATURES_ENABLED === 'true';
}

declare global {
  interface Window {
    __APP_CONFIG__?: PublicRuntimeConfig;
  }
}

function readConfigValue(runtimeValue: string | undefined, localValue: string | undefined): string {
  return runtimeValue?.trim() || localValue?.trim() || '';
}

export function getAuthConfig() {
  const runtime = window.__APP_CONFIG__;
  const baseUrl = readConfigValue(runtime?.AUTH_API_URL, import.meta.env.VITE_AUTH_API_URL);
  const turnstileEnabled = runtime?.TURNSTILE_ENABLED ?? import.meta.env.VITE_TURNSTILE_ENABLED === 'true';
  const siteKey = readConfigValue(runtime?.TURNSTILE_SITE_KEY, import.meta.env.VITE_TURNSTILE_SITE_KEY);
  const mockEnabled = import.meta.env.DEV && (runtime?.AUTH_MOCK_ENABLED ?? import.meta.env.VITE_AUTH_MOCK_ENABLED === 'true');
  return { baseUrl: baseUrl.replace(/\/$/, ''), turnstileEnabled, turnstileSiteKey: siteKey, mockEnabled };
}

export function getApiBaseUrl(): string {
  const runtime = typeof window === 'undefined' ? undefined : window.__APP_CONFIG__;
  const baseUrl = readConfigValue(runtime?.API_BASE_URL, import.meta.env.VITE_API_BASE_URL).replace(/\/+$/, '');
  if (baseUrl) return baseUrl;

  const error = new Error('Dịch vụ chưa được cấu hình');
  console.error(error.message, error);
  throw error;
}
