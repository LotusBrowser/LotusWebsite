import { NextResponse } from "next/server";
import { getLatestRelease } from "../../../lib/releases";

/**
 * Update manifest for Lotus, built from the newest GitHub Release on LotusBrowser/LotusReleases.
 * Same shape as before: { version, url, sha256, size, notes, date }.
 */
export const revalidate = 300;

export async function GET() {
  const latest = await getLatestRelease();
  if (!latest) return NextResponse.json({ error: "No releases available" }, { status: 503 });
  return NextResponse.json(latest);
}
