"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Menu, X, Sun, Moon, Bell } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeNoticeCount, setActiveNoticeCount] = useState(0)
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()

  const fetchNoticeCount = useCallback(async () => {
    try {
      const res = await fetch("/api/notice", { cache: "no-store" })
      if (!res.ok) return
      const data = await res.json()
      setActiveNoticeCount(typeof data.activeCount === "number" ? data.activeCount : data.active ? 1 : 0)
    } catch (error) {
      console.error("Failed to fetch notice count:", error)
    }
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    fetchNoticeCount()
    const interval = setInterval(fetchNoticeCount, 15000)
    const handleNoticeUpdate = () => {
      fetchNoticeCount()
    }
    window.addEventListener("notices-updated", handleNoticeUpdate)
    return () => {
      clearInterval(interval)
      window.removeEventListener("notices-updated", handleNoticeUpdate)
    }
  }, [fetchNoticeCount, pathname])

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/achievements", label: "Achievements" },
    { href: "/notice", label: "Notice" },
    { href: "/contact", label: "Contact" },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-3 h-16">
          <Link prefetch={true} href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <Image
              src="/Logo.jpg"
              alt="Energetic Nepal Logo"
              width={84}
              height={48}
              className="h-9 sm:h-11 w-auto rounded-lg logo-hover-spin group-hover:scale-105 transition-transform shrink-0 object-contain"
            />

            <div className="hidden sm:block">
              <div className="font-bold text-base xl:text-lg text-foreground whitespace-nowrap">
                Energetic Nepal Pvt. Ltd.
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => {
              const isNoticeLink = link.href === "/notice"
              const hasNotices = isNoticeLink && activeNoticeCount > 0

              return (
                <Link
                  prefetch={true}
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 xl:px-3 py-2 text-sm font-medium whitespace-nowrap transition-all relative group inline-flex items-center gap-1.5 ${
                    isActive(link.href)
                      ? "text-red-600 shadow-lg shadow-red-600/50 rounded-lg bg-red-600/10"
                      : "text-foreground hover:text-red-600"
                  }`}
                >
                  {hasNotices && (
                    <Bell className="w-3.5 h-3.5 text-red-600 animate-pulse shrink-0" />
                  )}
                  <span>{link.label}</span>
                  {hasNotices && (
                    <span
                      className="relative inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-bold leading-none text-white bg-red-600 rounded-full shadow-sm"
                      aria-label={`${activeNoticeCount} active notice`}
                    >
                      {activeNoticeCount}
                      <span className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-35" />
                    </span>
                  )}
                  {isActive(link.href) && (
                    <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-red-600/20 to-blue-600/20 -z-10 blur-md"></span>
                  )}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-blue-600 group-hover:w-full transition-all duration-300"></span>
                </Link>
              )
            })}
          </div>

          {/* Right side - Theme toggle and CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg bg-muted hover:bg-border transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-slate-700" />
                )}
              </button>
            )}

            <Link
              prefetch={true}
              href="/contact"
              className="hidden sm:inline-block px-3.5 xl:px-4 py-2 bg-gradient-to-r from-red-600 to-blue-600 text-white rounded-lg font-medium whitespace-nowrap hover:shadow-lg transition-shadow transform hover:scale-105"
            >
              Collab
            </Link>

            {/* Mobile & Tablet menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative p-2 rounded-lg hover:bg-border transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              {activeNoticeCount > 0 && !isOpen && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-red-600 rounded-full">
                  {activeNoticeCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2">
            {navLinks.map((link) => {
              const isNoticeLink = link.href === "/notice"
              const hasNotices = isNoticeLink && activeNoticeCount > 0

              return (
                <Link
                  prefetch={true}
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive(link.href)
                      ? "bg-red-600/10 text-red-600 border border-red-600/30"
                      : "text-foreground hover:text-red-600 hover:bg-border"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="inline-flex items-center gap-2">
                    {hasNotices && <Bell className="w-4 h-4 text-red-600 animate-pulse" />}
                    {link.label}
                  </span>
                  {hasNotices && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-red-600 rounded-full">
                      {activeNoticeCount}
                    </span>
                  )}
                </Link>
              )
            })}
            <Link
              prefetch={true}
              href="/contact"
              className="block px-3 py-2 bg-gradient-to-r from-red-600 to-blue-600 text-white rounded-lg font-medium text-center"
              onClick={() => setIsOpen(false)}
            >
              Collab
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
