// app/api/waf/rules/route.ts
import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export const runtime = "nodejs"

const RULE_FILE = "wafcheck.txt"


export async function GET() {
    
  try {
    const filePath = path.join(process.cwd(), RULE_FILE)
    const txt = await fs.readFile(filePath, 'utf8')
    
    const rules = txt
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)

    return NextResponse.json({ rules })
  } catch (error) {
    console.error('Failed to load WAF rules:', error)
    return NextResponse.json(
      { error: "Failed to load WAF rules" },
      { status: 500 }
    )
  }
}