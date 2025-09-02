// app/api/login/route.ts
import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export const runtime = "nodejs"

const USER = {
  email: "admin@example.com",
  hash: bcrypt.hashSync("password", 10), // demo pwd
}

export async function POST(req: NextRequest) {
  let body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Bad JSON" }, { status: 400 })
  }

  const { email = "", password = "" } = body

  if (email !== USER.email || !bcrypt.compareSync(password, USER.hash)) {
    return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 })
  }

  return NextResponse.json({ ok: true })
}
