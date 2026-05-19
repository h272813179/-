"use client"

import { useState } from "react"
import Link from "next/link"
import { categories } from "@/data/channels"

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-50 bg-dark-900/95 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">📡</span>
            <span className="text-xl font-bold text-white">
              Sport<span className="text-brand-500">Stream</span> Nav
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/" className="px-3 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors">
              Home
            </Link>
            <div className="relative group">
              <button className="px-3 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors flex items-center gap-1">
                Sports <span className="text-xs">▾</span>
              </button>
              <div className="absolute top-full left-0 mt-1 w-56 bg-dark-800 border border-gray-700 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/#live-now" className="px-3 py-2 text-sm text-red-400 hover:text-red-300 rounded-lg hover:bg-white/5 transition-colors flex items-center gap-1.5">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Live Now
            </Link>
          </nav>

          {/* Search + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center bg-dark-800 border border-gray-700 rounded-lg px-3 py-1.5">
              <input
                type="text"
                placeholder="Search sports, leagues..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm text-gray-200 placeholder-gray-500 outline-none w-48"
              />
              <span className="text-gray-500 text-sm">🔍</span>
            </div>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white"
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-800 mt-2 pt-4">
            <div className="flex items-center bg-dark-800 border border-gray-700 rounded-lg px-3 py-2 mb-3">
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm text-gray-200 placeholder-gray-500 outline-none w-full"
              />
              <span className="text-gray-500">🔍</span>
            </div>
            <Link href="/" className="block px-3 py-2 text-gray-300 hover:text-white" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/#live-now" className="block px-3 py-2 text-red-400" onClick={() => setMobileOpen(false)}>🔴 Live Now</Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="block px-3 py-2 text-gray-300 hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
