import { db } from "@/lib/db"
import { notices } from "@/lib/db/schema"
import { and, desc, eq, gt } from "drizzle-orm"
import { NextResponse } from "next/server"

// GET /api/notice -> the single most recent active notice + active count
export async function GET() {
  const now = new Date()
  const activeNotices = await db
    .select({
      id: notices.id,
      type: notices.type,
      title: notices.title,
      message: notices.message,
      fileName: notices.fileName,
      fileMime: notices.fileMime,
      expiresAt: notices.expiresAt,
      createdAt: notices.createdAt,
    })
    .from(notices)
    .where(and(eq(notices.active, true), gt(notices.expiresAt, now)))
    .orderBy(desc(notices.createdAt))

  if (!activeNotices.length) {
    return NextResponse.json({ active: false, activeCount: 0 })
  }

  const latest = activeNotices[0]

  return NextResponse.json({
    active: true,
    activeCount: activeNotices.length,
    id: latest.id,
    type: latest.type,
    title: latest.title,
    message: latest.message,
    fileName: latest.fileName,
    fileMime: latest.fileMime,
    expiresAt: latest.expiresAt,
    createdAt: latest.createdAt,
  })
}
