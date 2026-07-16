import { NextResponse } from "next/server";

export async function GET() {
  const raw = process.env.ENCRYPTION_KEY;
  const exists = raw !== undefined && raw !== null;
  const trimmed = exists ? raw!.trim() : "";
  let decodedLen = 0;
  let error: string | null = null;

  if (exists) {
    try {
      const buf = Buffer.from(trimmed, "hex");
      decodedLen = buf.length;
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }
  }

  return NextResponse.json({
    ENCRYPTION_KEY_exists: exists,
    ENCRYPTION_KEY_raw_length: exists ? raw!.length : 0,
    ENCRYPTION_KEY_trimmed_length: trimmed.length,
    ENCRYPTION_KEY_decoded_bytes: decodedLen,
    ENCRYPTION_KEY_first4: trimmed.length >= 4 ? trimmed.slice(0, 4) : trimmed,
    ENCRYPTION_KEY_last4: trimmed.length >= 4 ? trimmed.slice(-4) : trimmed,
    hex_decode_error: error,
    has_32_byte_key: decodedLen === 32,
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SUPABASE_URL_exists: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY_exists: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    META_APP_ID_exists: !!process.env.META_APP_ID,
    META_APP_SECRET_exists: !!process.env.META_APP_SECRET,
  });
}
