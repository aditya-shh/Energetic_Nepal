import { NextRequest, NextResponse } from "next/server"
import { pool } from "@/lib/db"

// GET /api/visitors -> logs a visit and increments total visitor count
export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get("path") || "/"
  
  try {
    const client = await pool.connect()
    try {
      // Log the individual visit without assuming extra optional columns exist
      try {
        await client.query(
          `INSERT INTO public.visitors (path, visited_at) VALUES ($1, NOW())`,
          [path]
        )
      } catch (logErr) {
        console.warn('[v0] Skipping visitor row insert:', logErr)
      }

      // Increment total visitor count using raw SQL for efficiency
      await client.query(
        `UPDATE public.visitor_stats SET total_visitors = total_visitors + 1, last_visit = NOW(), updated_at = NOW() WHERE id = 1`
      )

      // Get current visitor count
      const result = await client.query('SELECT total_visitors FROM public.visitor_stats WHERE id = 1')
      const totalCount = result.rows[0]?.total_visitors ?? 0

      return NextResponse.json({ visitors: totalCount })
    } finally {
      client.release()
    }
  } catch (error: any) {
    console.error('[v0] Error tracking visitor:', error)
    return NextResponse.json({ visitors: 0, error: 'Failed to track visitor', message: error.message }, { status: 500 })
  }
}
