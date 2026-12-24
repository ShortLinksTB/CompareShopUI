import { getApiBaseUrl } from './auth/runtimeConfig';
import { CONTACT_EMAIL } from './contactDetails';

const REQUEST_TIMEOUT_MS = 3000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function getFooterContactEmail(fetcher: typeof fetch = globalThis.fetch.bind(globalThis)): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetcher(`${getApiBaseUrl()}/api/v1/public/site-config`, { signal: controller.signal });
    if (!response.ok) return CONTACT_EMAIL;
    const body = await response.json() as { footerContactEmail?: unknown };
    const email = typeof body.footerContactEmail === 'string' ? body.footerContactEmail.trim() : '';
    return email && EMAIL_PATTERN.test(email) ? email : CONTACT_EMAIL;
  } catch {
    return CONTACT_EMAIL;
  } finally {
    clearTimeout(timeout);
  }
}
