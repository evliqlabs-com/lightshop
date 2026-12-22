import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getDemoPasscodeHint,
  getSessionCookieOptions,
  isAdminAuthenticated,
  isSecureRequest,
  verifyPasscode,
} from "@/lib/admin-auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    demoHint: authenticated ? null : getDemoPasscodeHint(),
  });
}

export async function POST(request: Request) {
  let body: { passcode?: string } = {};
  try {
    body = (await request.json()) as { passcode?: string };
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 },
    );
  }

  const passcode = typeof body.passcode === "string" ? body.passcode.trim() : "";
  if (!passcode || !verifyPasscode(passcode)) {
    return NextResponse.json(
      { error: "Incorrect admin passcode." },
      { status: 401 },
    );
  }

  const token = createSessionToken();
  const secure = isSecureRequest(request);
  const res = NextResponse.json({ authenticated: true });
  res.cookies.set(ADMIN_COOKIE_NAME, token, getSessionCookieOptions(secure));
  return res;
}

export async function DELETE(request: Request) {
  const secure = isSecureRequest(request);
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", getSessionCookieOptions(secure, 0));
  return res;
}
