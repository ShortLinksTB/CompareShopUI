import { getApiBaseUrl } from './auth/runtimeConfig';
import { CONTACT_EMAIL } from './contactDetails';

const REQUEST_TIMEOUT_MS = 3000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FooterSocialLinks = {
  facebook: string | null;
  instagram: string | null;
  linkedin: string | null;
};

export type FooterSiteConfig = {
  contactEmail: string;
  socialLinks: FooterSocialLinks;
};

const EMPTY_SOCIAL_LINKS: FooterSocialLinks = { facebook: null, instagram: null, linkedin: null };

function getSafeSocialUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.startsWith('https://')) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function getSocialLinks(value: unknown): FooterSocialLinks {
  if (!value || typeof value !== 'object') return EMPTY_SOCIAL_LINKS;
  const links = value as Record<string, unknown>;
  return {
    facebook: getSafeSocialUrl(links.facebook),
    instagram: getSafeSocialUrl(links.instagram),
    linkedin: getSafeSocialUrl(links.linkedin),
  };
}

export async function getFooterSiteConfig(fetcher: typeof fetch = globalThis.fetch.bind(globalThis)): Promise<FooterSiteConfig> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetcher(`${getApiBaseUrl()}/public/site-config`, { signal: controller.signal });
    if (!response.ok) return { contactEmail: CONTACT_EMAIL, socialLinks: EMPTY_SOCIAL_LINKS };
    const body = await response.json() as { footerContactEmail?: unknown; footerSocialLinks?: unknown };
    const email = typeof body.footerContactEmail === 'string' ? body.footerContactEmail.trim() : '';
    return {
      contactEmail: email && EMAIL_PATTERN.test(email) ? email : CONTACT_EMAIL,
      socialLinks: getSocialLinks(body.footerSocialLinks),
    };
  } catch {
    return { contactEmail: CONTACT_EMAIL, socialLinks: EMPTY_SOCIAL_LINKS };
  } finally {
    clearTimeout(timeout);
  }
}
