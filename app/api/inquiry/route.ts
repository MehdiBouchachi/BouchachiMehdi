import { NextResponse } from 'next/server';
import { checkInquiry, readInquiry } from '@/lib/inquiry';
import { emailIsConfigured, sendInquiry } from '@/lib/mailer';

const MAX_BODY = 20_000;
const WINDOW = 10 * 60 * 1000;
const MAX_PER_WINDOW = 4;
/** Per server instance. It slows a simple script down; it is not a defence against a distributed one. */
const recent = new Map<string, number[]>();

function tooMany(address: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  const times = (recent.get(address) ?? []).filter((time) => now - time < WINDOW);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(address, [...times, now]);
  return false;
}

const answer = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== host)) return answer(403, { error: 'origin' });
  if (!request.headers.get('content-type')?.startsWith('application/json')) return answer(415, { error: 'content-type' });

  const text = await request.text();
  if (text.length > MAX_BODY) return answer(413, { error: 'too-large' });
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return answer(400, { error: 'invalid-json' });
  }

  // Hidden field filled in, or completed faster than a person can read the form.
  if (body.fax || typeof body.elapsed !== 'number' || body.elapsed < 2500) return answer(400, { error: 'rejected' });

  const inquiry = readInquiry(body);
  const errors = checkInquiry(inquiry);
  if (Object.keys(errors).length > 0) return answer(422, { errors });
  if (!emailIsConfigured()) return answer(503, { error: 'not-configured' });
  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown')) return answer(429, { error: 'rate-limit' });
  return (await sendInquiry(inquiry)) ? answer(200, { ok: true }) : answer(502, { error: 'delivery' });
}
