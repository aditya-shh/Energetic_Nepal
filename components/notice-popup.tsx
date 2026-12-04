'use client'

import { useEffect, useState, useCallback } from 'react'
import { X, Inbox, FileText, ImageIcon, Bell } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'

type Notice = {
  id: number
  type: 'text' | 'pdf' | 'image'
  title: string | null
  message: string | null
  fileName: string | null
  fileMime: string | null
  createdAt: Date | string
}

interface NoticePopupProps {
  notice: Notice | null
  onClose: () => void
  autoCloseMs?: number
}

export default function NoticePopup({ notice, onClose, autoCloseMs }: NoticePopupProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(
    autoCloseMs ? Math.ceil(autoCloseMs / 1000) : 0
  )

  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!notice || !autoCloseMs) return

    const totalSeconds = Math.ceil(autoCloseMs / 1000)
    setSecondsLeft(totalSeconds)

    const closeTimer = setTimeout(() => {
      handleClose()
    }, autoCloseMs)

    const tickInterval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 1))
    }, 1000)

    return () => {
      clearTimeout(closeTimer)
      clearInterval(tickInterval)
    }
  }, [notice, autoCloseMs, handleClose])

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          key={`notice-popup-${notice.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-50 px-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card border-2 border-red-600 rounded-xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-blue-600 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 animate-bounce" />
                <h2 className="text-xl font-bold">New Notice!</h2>
              </div>
              <div className="flex items-center gap-3">
                {autoCloseMs && (
                  <span className="text-xs font-medium bg-white/20 px-2.5 py-1 rounded-full">
                    Closing in {secondsLeft}s
                  </span>
                )}
                <button
                  onClick={handleClose}
                  aria-label="Close notice popup"
                  className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 5-second auto-close progress bar */}
            {autoCloseMs && (
              <div className="w-full h-1 bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: autoCloseMs / 1000, ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-red-600 to-blue-600"
                />
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 space-y-4">
              <div>
                <h3 className="font-bold text-lg text-foreground">
                  {notice.title || 'Important Notice'}
                </h3>
                {notice.createdAt && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Posted {new Date(notice.createdAt).toLocaleString()}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                {notice.type === 'text' && (
                  <>
                    <Inbox className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-muted-foreground">Text Message</span>
                  </>
                )}
                {notice.type === 'pdf' && (
                  <>
                    <FileText className="w-5 h-5 text-red-600" />
                    <span className="text-sm text-muted-foreground">PDF Document</span>
                  </>
                )}
                {notice.type === 'image' && (
                  <>
                    <ImageIcon className="w-5 h-5 text-purple-600" />
                    <span className="text-sm text-muted-foreground">Image</span>
                  </>
                )}
              </div>

              {notice.type === 'text' && notice.message && (
                <div className="bg-muted p-4 rounded-lg border border-border">
                  <p className="text-foreground line-clamp-4 whitespace-pre-wrap">{notice.message}</p>
                </div>
              )}

              {notice.type === 'image' && (
                <div className="rounded-lg overflow-hidden bg-muted border border-border h-auto">
                  <img
                    src={`/api/notices/file/${notice.id}`}
                    alt={notice.title || 'Notice'}
                    className="w-full h-full object-contain max-h-[50vh]"
                  />
                </div>
              )}

              {notice.type === 'pdf' && (
                <div className="bg-muted p-5 rounded-lg border border-border text-center space-y-2">
                  <FileText className="w-10 h-10 text-red-600 mx-auto" />
                  <p className="text-sm font-semibold">{notice.fileName || 'PDF Notice'}</p>
                  <p className="text-xs text-muted-foreground">
                    Click View Full Notice below to read or download the PDF
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-border px-6 py-4 flex gap-3 bg-muted">
              <Link
                href={`/notice/${notice.id}`}
                className="flex-1 bg-gradient-to-r from-red-600 to-blue-600 text-white py-2.5 rounded-lg font-medium hover:shadow-lg transition-all text-center"
                onClick={handleClose}
              >
                View Full Notice
              </Link>
              <button
                onClick={handleClose}
                className="px-4 py-2.5 border border-border rounded-lg hover:bg-background transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
