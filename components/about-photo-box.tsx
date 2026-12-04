'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'motion/react'

// Add or replace your 3-4 image paths here (files stored in /public)
const ABOUT_PHOTOS = [
  {
    src: '/electrical-substation-construction.jpg',
    alt: 'Electrical Substation Construction',
    caption: 'Electrical Substation Construction',
  },
  {
    src: '/power-substation-installation.jpg',
    alt: 'Power Substation Installation',
    caption: 'Power Substation Installation',
  },
  {
    src: '/substation-construction-site.jpg',
    alt: 'Substation Construction Site',
    caption: 'Field Engineering & Site Execution',
  },
  {
    src: '/transmission-line-project.jpg',
    alt: 'Transmission Line Project',
    caption: 'Power Transmission & Infrastructure',
  },
]

const SLIDE_INTERVAL_MS = 2500

export default function AboutPhotoBox() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || ABOUT_PHOTOS.length <= 1) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ABOUT_PHOTOS.length)
    }, SLIDE_INTERVAL_MS)

    return () => clearInterval(timer)
  }, [isPaused])

  const currentPhoto = ABOUT_PHOTOS[currentIndex]

  return (
    <div
      className="relative rounded-xl p-2 bg-gradient-to-br from-red-600/20 via-blue-600/20 to-amber-600/20 border-2 border-red-600/30 shadow-xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative w-full h-64 sm:h-72 lg:h-80 rounded-lg overflow-hidden bg-muted">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPhoto.src}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
              priority={currentIndex === 0}
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Caption & Slide Indicators */}
        <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between gap-3 z-10">
          <span className="text-sm font-medium text-white drop-shadow">
            {currentPhoto.caption}
          </span>

          <div className="flex items-center gap-1.5">
            {ABOUT_PHOTOS.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`View photo ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-6 bg-gradient-to-r from-red-500 to-blue-500'
                    : 'w-2 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
