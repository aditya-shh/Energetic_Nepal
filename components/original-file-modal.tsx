'use client'

import { useEffect, useState } from 'react'
import { X, Download, ExternalLink, Maximize2, Minimize2, FileText, ImageIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import PdfViewer from './pdf-viewer'

export type FilePreviewNotice = {
  id: number
  type: 'pdf' | 'image'
  title: string | null
  fileName: string | null
}

interface OriginalFileModalProps {
  notice: FilePreviewNotice | null
  onClose: () => void
}

export default function OriginalFileModal({ notice, onClose }: OriginalFileModalProps) {
  const [actualSize, setActualSize] = useState(false)

  useEffect(() => {
    setActualSize(false)
  }, [notice?.id])

  useEffect(() => {
    if (!notice) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [notice, onClose])

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          key={`original-file-${notice.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col"
          onClick={onClose}
        >
          {/* Top Toolbar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-zinc-950/90 border-b border-white/10 text-white shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              {notice.type === 'pdf' ? (
                <FileText className="w-5 h-5 text-red-500 shrink-0" />
              ) : (
                <ImageIcon className="w-5 h-5 text-blue-400 shrink-0" />
              )}
              <div className="min-w-0">
                <p className="font-semibold text-sm sm:text-base truncate">
                  {notice.title || (notice.type === 'pdf' ? 'PDF Document' : 'Notice Image')}
                </p>
                {notice.fileName && (
                  <p className="text-xs text-zinc-400 truncate">{notice.fileName}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {notice.type === 'image' && (
                <button
                  type="button"
                  onClick={() => setActualSize((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium transition-colors"
                  title={actualSize ? 'Fit to screen' : 'View 100% original size'}
                >
                  {actualSize ? (
                    <>
                      <Minimize2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Fit Screen</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Original Size</span>
                    </>
                  )}
                </button>
              )}

              <a
                href={`/api/notices/file/${notice.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium transition-colors"
                title="Open raw file in new tab"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">Open Original</span>
              </a>

              <a
                href={`/api/notices/file/${notice.id}`}
                download={
                  notice.fileName ||
                  (notice.type === 'pdf' ? `notice-${notice.id}.pdf` : `notice-${notice.id}`)
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-blue-600 hover:opacity-90 text-xs sm:text-sm font-medium transition-opacity"
                title="Download original file"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close file viewer"
                className="p-2 rounded-lg bg-white/10 hover:bg-red-600 text-white transition-colors ml-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div
            className={`flex-1 min-h-0 flex ${
              notice.type === 'image' && actualSize
                ? 'overflow-auto items-start justify-center p-4 sm:p-6'
                : 'items-center justify-center p-3 sm:p-6 overflow-hidden'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {notice.type === 'image' ? (
              <img
                src={`/api/notices/file/${notice.id}`}
                alt={notice.title || notice.fileName || 'Original notice image'}
                className={
                  actualSize
                    ? 'max-w-none w-auto h-auto rounded shadow-2xl'
                    : 'max-w-full max-h-full w-auto h-auto object-contain rounded shadow-2xl'
                }
              />
            ) : (
              <div className="w-full max-w-5xl h-full flex flex-col">
                <PdfViewer
                  url={`/api/notices/file/${notice.id}`}
                  fileName={notice.fileName}
                  maxHeightClass="h-full"
                />
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
