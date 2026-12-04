'use client'

import { useEffect, useState } from 'react'
import NoticePopup from './notice-popup'

type NoticeItem = {
  id: number
  type: 'text' | 'pdf' | 'image'
  title: string | null
  message: string | null
  fileName: string | null
  fileMime: string | null
  createdAt: string
}

export default function HomeNoticePopup() {
  const [notice, setNotice] = useState<NoticeItem | null>(null)

  useEffect(() => {
    let active = true

    const loadNotice = async () => {
      try {
        const res = await fetch('/api/notice', { cache: 'no-store' })
        if (!res.ok) return
        const data = await res.json()
        if (active && data.active && data.id) {
          setNotice({
            id: data.id,
            type: data.type,
            title: data.title ?? null,
            message: data.message ?? null,
            fileName: data.fileName ?? null,
            fileMime: data.fileMime ?? null,
            createdAt: data.createdAt || new Date().toISOString(),
          })
        }
      } catch (err) {
        console.error('Failed to fetch home notice popup:', err)
      }
    }

    loadNotice()

    return () => {
      active = false
    }
  }, [])

  return (
    <NoticePopup
      notice={notice}
      onClose={() => setNotice(null)}
      autoCloseMs={5000}
    />
  )
}
