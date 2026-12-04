'use client'

import { useEffect, useRef, useState } from 'react'
import { ZoomIn, ZoomOut, RotateCcw, Loader2, AlertCircle, Download, ExternalLink } from 'lucide-react'

interface PdfViewerProps {
  url: string
  fileName?: string | null
  maxHeightClass?: string
}

type PdfJsModule = typeof import('pdfjs-dist')
let pdfjsModulePromise: Promise<PdfJsModule> | null = null

function getPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsModulePromise) {
    // @ts-expect-error Static ES module served from /public/pdf.min.mjs at runtime
    pdfjsModulePromise = import(/* webpackIgnore: true */ '/pdf.min.mjs')
  }
  return pdfjsModulePromise
}

export default function PdfViewer({
  url,
  fileName,
  maxHeightClass = 'max-h-[78vh]',
}: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const pdfBytesCacheRef = useRef<{ url: string; bytes: Uint8Array } | null>(null)
  const [numPages, setNumPages] = useState<number>(0)
  const [scale, setScale] = useState<number>(1.2)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    let pdfDoc: any = null

    async function renderPdf() {
      setLoading(true)
      setError(null)
      setNumPages(0)

      const container = containerRef.current
      if (container) {
        container.innerHTML = ''
      }

      try {
        let bytes: Uint8Array
        if (pdfBytesCacheRef.current && pdfBytesCacheRef.current.url === url) {
          bytes = pdfBytesCacheRef.current.bytes
        } else {
          const res = await fetch(url, { cache: 'no-store' })
          if (!res.ok) {
            throw new Error(`Failed to load PDF (HTTP ${res.status})`)
          }
          const buffer = await res.arrayBuffer()
          if (cancelled) return
          bytes = new Uint8Array(buffer)
          pdfBytesCacheRef.current = { url, bytes }
        }

        // Verify the payload actually contains a %PDF- header before passing to PDF.js
        const headerSlice = bytes.subarray(0, Math.min(bytes.length, 1024))
        const headerText = new TextDecoder('ascii', { fatal: false }).decode(headerSlice)
        if (!headerText.includes('%PDF-')) {
          throw new Error(
            'This file does not contain valid PDF data and cannot be previewed. If you are an admin, please delete this notice and re-upload the original PDF file.'
          )
        }

        const pdfjsLib = await getPdfJs()
        if (cancelled) return

        pdfjsLib.GlobalWorkerOptions.workerSrc = `${window.location.origin}/pdf.worker.min.mjs`

        const loadingTask = pdfjsLib.getDocument({ data: bytes.slice() })
        pdfDoc = await loadingTask.promise
        if (cancelled) return

        setNumPages(pdfDoc.numPages)

        const targetContainer = containerRef.current
        if (!targetContainer) return
        targetContainer.innerHTML = ''

        const dpr = Math.min(window.devicePixelRatio || 1, 2)

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          if (cancelled) return
          const page = await pdfDoc.getPage(pageNum)
          const viewport = page.getViewport({ scale })

          const pageWrapper = document.createElement('div')
          pageWrapper.className =
            'relative bg-white shadow-md rounded overflow-hidden border border-zinc-200 mx-auto'
          pageWrapper.style.width = `${Math.floor(viewport.width)}px`
          pageWrapper.style.maxWidth = '100%'

          const canvas = document.createElement('canvas')
          const context = canvas.getContext('2d')
          if (!context) continue

          canvas.width = Math.floor(viewport.width * dpr)
          canvas.height = Math.floor(viewport.height * dpr)
          canvas.style.width = '100%'
          canvas.style.height = 'auto'
          canvas.style.display = 'block'

          context.setTransform(dpr, 0, 0, dpr, 0, 0)

          const label = document.createElement('div')
          label.className =
            'text-[11px] font-medium text-zinc-500 bg-zinc-100 px-3 py-1 border-t border-zinc-200 text-center'
          label.textContent = `Page ${pageNum} of ${pdfDoc.numPages}`

          pageWrapper.appendChild(canvas)
          pageWrapper.appendChild(label)
          targetContainer.appendChild(pageWrapper)

          await page.render({
            canvas,
            canvasContext: context,
            viewport,
          }).promise
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err?.message || 'Unable to display PDF preview')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    renderPdf()

    return () => {
      cancelled = true
      if (pdfDoc && typeof pdfDoc.destroy === 'function') {
        pdfDoc.destroy().catch(() => {})
      }
    }
  }, [url, scale])

  return (
    <div className="flex flex-col w-full h-full bg-zinc-100 dark:bg-zinc-900 rounded-lg border border-border overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-zinc-200/80 dark:bg-zinc-800 border-b border-border text-xs sm:text-sm shrink-0">
        <span className="font-medium text-foreground">
          {loading
            ? 'Loading PDF...'
            : numPages > 0
              ? `${numPages} ${numPages === 1 ? 'Page' : 'Pages'} · ${Math.round(scale * 100)}%`
              : 'PDF Viewer'}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.6, +(s - 0.2).toFixed(1)))}
            className="p-1.5 rounded bg-background hover:bg-accent border border-border transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setScale(1.2)}
            className="p-1.5 rounded bg-background hover:bg-accent border border-border transition-colors"
            title="Reset zoom"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2.6, +(s + 0.2).toFixed(1)))}
            className="p-1.5 rounded bg-background hover:bg-accent border border-border transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Pages Scroll Area */}
      <div className={`flex-1 overflow-auto p-3 sm:p-5 space-y-4 ${maxHeightClass}`}>
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin text-red-600" />
            <p className="text-sm font-medium">Rendering original PDF pages...</p>
          </div>
        )}

        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center gap-4">
            <AlertCircle className="w-10 h-10 text-red-600" />
            <p className="text-sm text-muted-foreground">{error}</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-blue-600 text-white rounded-lg text-sm font-medium"
              >
                <ExternalLink className="w-4 h-4" />
                Open Original PDF
              </a>
              <a
                href={url}
                download={fileName || 'notice.pdf'}
                className="inline-flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
            </div>
          </div>
        )}

        <div ref={containerRef} className="space-y-5" />
      </div>
    </div>
  )
}
