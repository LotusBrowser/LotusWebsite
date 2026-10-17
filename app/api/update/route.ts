import { NextResponse } from "next/server";
import { LOTUS_API_URL } from "../../config/site";

/**
 * The update manifest moved to the Lotus API project: https://api.browselotus.net/update
 * Kept as a permanent redirect so nothing that still points at browselotus.net/api/update breaks.
 */
export const dynamic = "force-static";

export function GET() {
  return NextResponse.redirect(`${LOTUS_API_URL}/update`, 308);
}
