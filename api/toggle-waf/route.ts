// app/api/toggle-waf/route.ts
import { NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  try {
    const raw = await req.clone().text()
    const data = raw ? JSON.parse(raw) : {}
    const mode = data.mode ?? "on"

    const res = NextResponse.json({
      success: true,
      message: `WAF ${mode === "on" ? "enabled" : "disabled"}`,
      wafMode: mode,
    })

    res.cookies.set("waf", mode, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    })

    return res
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 }
    )
  }
}