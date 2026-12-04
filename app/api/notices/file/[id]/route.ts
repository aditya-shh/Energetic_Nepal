import { pool } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params
    const noticeId = parseInt(idParam)

    if (!noticeId) {
      return NextResponse.json({ error: 'Invalid notice ID' }, { status: 400 })
    }

    // Use raw SQL to retrieve binary file data
    const client = await pool.connect()
    try {
      const result = await client.query(
        'SELECT file_data, file_mime, file_name FROM notices WHERE id = $1',
        [noticeId]
      )

      if (!result.rows.length || !result.rows[0].file_data) {
        return NextResponse.json({ error: 'File not found' }, { status: 404 })
      }

      const fileData = result.rows[0].file_data
      const rawFileName = String(result.rows[0].file_name || `notice-${noticeId}`)
      const asciiFileName = rawFileName
        .replace(/[\u00A0\u202F]/g, ' ')
        .replace(/[^\x20-\x7E]/g, '_')
        .replace(/["\\\r\n;]/g, '_')
      const encodedFileName = encodeURIComponent(rawFileName).replace(
        /['()*]/g,
        (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
      )

      let mimeType = String(result.rows[0].file_mime || 'application/octet-stream')
        .replace(/[^\x20-\x7E]/g, '')
        .trim() || 'application/octet-stream'

      if (rawFileName.toLowerCase().endsWith('.pdf') && mimeType === 'application/octet-stream') {
        mimeType = 'application/pdf'
      }

      return new NextResponse(fileData, {
        headers: {
          'Content-Type': mimeType,
          'Content-Disposition': `inline; filename="${asciiFileName}"; filename*=UTF-8''${encodedFileName}`,
          'Cache-Control': 'public, max-age=3600',
        },
      })
    } finally {
      client.release()
    }
  } catch (error) {
    console.error('Error serving file:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
