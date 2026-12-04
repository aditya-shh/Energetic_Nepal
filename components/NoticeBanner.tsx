"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { Bell, X } from "lucide-react"

type NoticeData = {
  active: boolean
  activeCount?: number
  id?: number
  type?: "text" | "pdf" | "image"
  title?: string | null
  message?: string | null
  fileName?: string | null
  fileMime?: string | null
  expiresAt?: string
}

export default function NoticeBanner() {
  const [notice, setNotice] = useState<NoticeData | null>(null)
  const [dismissed, setDismissed] = useState(false)

  const fetchNotice = useCallback(async () => {
    try {
      const res = await fetch("/api/notice", { cache: "no-store" })
      if (!res.ok) return
      const data: NoticeData = await res.json()
      setNotice(data)

      const dismissedKey = localStorage.getItem("dismissed-notice")
      const currentKey = `${data.id}-${data.expiresAt}`
      setDismissed(data.active ? dismissedKey === currentKey : false)
    } catch (e) {
      console.error(e)
    }
  }, [])

  useEffect(() => {
    fetchNotice()
    const interval = setInterval(fetchNotice, 15000)
    const handleNoticeUpdate = () => {
      fetchNotice()
    }
    window.addEventListener("notices-updated", handleNoticeUpdate)
    return () => {
      clearInterval(interval)
      window.removeEventListener("notices-updated", handleNoticeUpdate)
    }
  }, [fetchNotice])

  const handleDismiss = () => {
    if (notice) {
      localStorage.setItem("dismissed-notice", `${notice.id}-${notice.expiresAt}`)
    }
    setDismissed(true)
  }

  if (!notice || !notice.active || dismissed) return null

  const isFile = notice.type === "pdf" || notice.type === "image"
  const displayText = isFile
    ? notice.title || "New notice posted"
    : notice.title
      ? `${notice.title}: ${notice.message || ""}`
      : notice.message || "New notice posted"

  const noticeHref = notice.id ? `/notice/${notice.id}` : "/notice"

  return (
    <div className="w-full bg-gradient-to-r from-red-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center justify-center gap-2.5 flex-1 text-sm font-medium text-center">
          <Bell className="w-4 h-4 shrink-0 animate-pulse" />
          <span className="truncate max-w-2xl">{displayText}</span>
          <Link href={noticeHref} className="underline ml-1 font-semibold shrink-0 hover:text-white/90">
            View notice
          </Link>
        </div>
        <button
          onClick={handleDismiss}
          aria-label="Dismiss notice"
          className="shrink-0 hover:bg-white/20 rounded-full p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
