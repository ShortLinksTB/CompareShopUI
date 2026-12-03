import { getApiBaseUrl } from './auth/runtimeConfig';

export interface ComplaintSubmission {
  fullName: string;
  email: string;
  relatedUrl: string | null;
  content: string;
  consent: true;
  consentPolicyVersion: string;
  website: '';
}

export async function submitComplaint(submission: ComplaintSubmission): Promise<string> {
  const response = await fetch(`${getApiBaseUrl()}/public/complaints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submission),
  });

  if (response.status !== 202) throw new Error('Không thể gửi yêu cầu');
  const result = await response.json() as { referenceId?: unknown };
  if (typeof result.referenceId !== 'string' || !result.referenceId.trim()) {
    throw new Error('Phản hồi không hợp lệ');
  }
  return result.referenceId;
}
