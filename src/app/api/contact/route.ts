import { NextResponse } from 'next/server';

// Simple in-memory rate limiter to prevent spam attacks
const ipCache = new Map<string, { count: number; lastRequest: number }>();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 3;

export async function POST(request: Request) {
  try {
    // CSRF Protection: Verify Origin and Host headers
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (origin && !origin.includes(host || '')) {
      return NextResponse.json(
        { error: 'Akses ditolak: Verifikasi keamanan gagal.' },
        { status: 403 }
      );
    }

    // Rate Limiting Check
    const ip = request.headers.get('x-forwarded-for') || 'anonymous';
    const now = Date.now();
    const userRequests = ipCache.get(ip);

    if (userRequests) {
      if (now - userRequests.lastRequest < RATE_LIMIT_WINDOW) {
        if (userRequests.count >= MAX_REQUESTS) {
          return NextResponse.json(
            { error: 'Terlalu banyak permintaan. Silakan coba lagi dalam satu menit.' },
            { status: 429 }
          );
        }
        userRequests.count += 1;
      } else {
        userRequests.count = 1;
        userRequests.lastRequest = now;
      }
    } else {
      ipCache.set(ip, { count: 1, lastRequest: now });
    }

    const body = await request.json();
    const { name, email, message } = body;

    // Server-side Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Nama lengkap harus diisi minimal 2 karakter.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format alamat email tidak valid.' },
        { status: 400 }
      );
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { error: 'Pesan harus diisi minimal 10 karakter.' },
        { status: 400 }
      );
    }

    // In a production app, you would send this data to an email service (e.g., Resend, SendGrid)
    // or store it in a secure database.
    // Example: await sendEmail({ name, email, message });

    return NextResponse.json(
      { success: true, message: 'Pesan Anda berhasil dikirim!' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Terjadi kesalahan internal pada server.' },
      { status: 500 }
    );
  }
}