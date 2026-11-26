import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const currentVersion = process.env.APP_VERSION || '1.0.1';
  const latestVersion = process.env.APP_LATEST_VERSION || currentVersion;
  return NextResponse.json({
    currentVersion,
    latestVersion,
    updateAvailable: latestVersion !== currentVersion,
    updateMode: process.env.APP_UPDATE_MODE || 'manual',
    releaseNotesUrl: process.env.APP_RELEASE_NOTES_URL || null,
  }, { headers: { 'Cache-Control': 'no-store' } });
}
