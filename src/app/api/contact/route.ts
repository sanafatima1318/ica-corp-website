import { NextRequest, NextResponse } from 'next/server';

interface EnquiryPayload {
  fullName?: string;
  businessEmail?: string;
  organizationName?: string;
  serviceOfInterest?: string;
  message?: string;
  privacyAccepted?: boolean;
  website?: string; // Honeypot field
}

// Simple in-memory sliding-window rate limiter per IP (protects against spam bursts)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = requestLog.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Too many enquiry submissions from this connection. Please wait a few minutes before trying again.',
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as EnquiryPayload;

    // Honeypot check: silently accept to avoid tipping off automated bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: `ICA-REF-${Date.now().toString(36).toUpperCase()}`,
          message: 'Your business enquiry has been received.',
        },
        { status: 200 }
      );
    }

    const fullName = (body.fullName ?? '').trim();
    const businessEmail = (body.businessEmail ?? '').trim();
    const organizationName = (body.organizationName ?? '').trim();
    const serviceOfInterest = (body.serviceOfInterest ?? '').trim();
    const message = (body.message ?? '').trim();
    const privacyAccepted = Boolean(body.privacyAccepted);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > 120) {
      fieldErrors.fullName = 'Please enter your full name (2–120 characters).';
    }
    if (!EMAIL_REGEX.test(businessEmail) || businessEmail.length > 180) {
      fieldErrors.businessEmail = 'Please provide a valid business email address.';
    }
    if (message.length < 15 || message.length > 4000) {
      fieldErrors.message =
        'Please share a brief overview of your project requirements (at least 15 characters).';
    }
    if (organizationName.length > 160) {
      fieldErrors.organizationName = 'Organization name must be 160 characters or fewer.';
    }
    if (!privacyAccepted) {
      fieldErrors.privacyAccepted =
        'Please acknowledge the privacy notice to submit your enquiry.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Please review the highlighted fields before submitting.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `ICA-${new Date().getFullYear()}-${Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase()}`;

    // Optional secure server-side webhook integration when configured in environment
    const webhookUrl = process.env.CORP_ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.CORP_ENQUIRY_WEBHOOK_TOKEN
            ? { Authorization: `Bearer ${process.env.CORP_ENQUIRY_WEBHOOK_TOKEN}` }
            : {}),
        },
        body: JSON.stringify({
          referenceId,
          fullName,
          businessEmail,
          organizationName: organizationName || undefined,
          serviceOfInterest: serviceOfInterest || undefined,
          message,
          receivedAt: new Date().toISOString(),
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              'We could not route your enquiry at this moment. Please retry shortly or verify your connection.',
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          'Thank you. Your business enquiry has been logged for review by the ICA Corp engineering and advisory team.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Invalid enquiry payload or unexpected processing error. Please verify your entries and try again.',
      },
      { status: 400 }
    );
  }
}
