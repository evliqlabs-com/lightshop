import { connection, NextResponse } from "next/server";
import { fetchLiveGoogleReviews } from "@/lib/google-reviews";

export async function GET() {
  await connection();
  const payload = await fetchLiveGoogleReviews();
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
