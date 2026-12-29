import 'server-only';
import { inquirySubject, inquiryText, type Inquiry } from './inquiry';
import { site } from './site';

/**
 * Email delivery is off until both variables are set (see docs/ARCHITECTURE.md). Without them the contact
 * form uses the visitor's own email application. The provider is called over plain HTTPS, so there is no SDK.
 */
const settings = () => ({ key: process.env.RESEND_API_KEY, from: process.env.INQUIRY_FROM });
export const emailIsConfigured = () => Boolean(settings().key && settings().from);

export async function sendInquiry(inquiry: Inquiry): Promise<boolean> {
  const { key, from } = settings();
  if (!key || !from) return false;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [site.email], reply_to: inquiry.email, subject: inquirySubject(inquiry), text: inquiryText(inquiry) }),
      signal: AbortSignal.timeout(8000),
    });
    // The status is enough to investigate. The message itself is never logged.
    if (!response.ok) console.error('Inquiry email refused by the provider, status', response.status);
    return response.ok;
  } catch (error) {
    console.error('Inquiry email could not be delivered:', error instanceof Error ? error.name : 'unknown error');
    return false;
  }
}
