import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ status: "ok", service: "furniverse-web", timestamp: new Date().toISOString() });
}
