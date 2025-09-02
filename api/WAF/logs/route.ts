// app/api/waf/logs/route.ts
import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export const runtime = "nodejs"

const LOG_FILE = "logs/waf-blocked.txt"

export async function POST(request: NextRequest) {
  try {
    const { url, method, ip, body } = await request.json()
    const logLine = `[${new Date().toISOString()}] IP=${ip} ${method} ${url}\n${body}\n\n`
    const logPath = path.join(process.cwd(), LOG_FILE)

    await fs.mkdir(path.dirname(logPath), { recursive: true })
    await fs.appendFile(logPath, logLine, 'utf8')

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to log WAF block:', error)
    return NextResponse.json(
      { success: false, error: "Failed to log blocked request" },
      { status: 500 }
    )
  }
}