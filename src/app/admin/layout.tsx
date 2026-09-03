'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  User,
  Compass,
  Feather,
  Image as ImageIcon,
  BookOpen,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Languages,
  Sliders,
  RefreshCw,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { revalidateWebsite } from '@/app/actions/revalidate'

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Profile', href: '/admin/profile', icon: User },
  { name: 'Journey', href: '/admin/journey', icon: Compass },
  { name: 'Poetry & Ghazals', href: '/admin/poetry', icon: Feather },
  { name: 'Languages', href: '/admin/languages', icon: Languages },
  { name: 'Memories / Gallery', href: '/admin/memories', icon: ImageIcon },
  { name: 'Notebook', href: '/admin/notebook', icon: BookOpen },
  { name: 'Settings & Audio', href: '/admin/settings', icon: Sliders },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [syncing, setSyncing] = useState(false)
  const [syncMessage, setSyncMessage] = useState<string | null>(null)
  const supabase = createClient()

  const handleSync = async () => {
    setSyncing(true)
    try {
      const res = await revalidateWebsite()
      if (res.success) {
        setSyncMessage('Synced!')
        setTimeout(() => setSyncMessage(null), 3000)
      } else {
        setSyncMessage('Error')
        setTimeout(() => setSyncMessage(null), 3000)
      }
    } catch {
      setSyncMessage('Error')
      setTimeout(() => setSyncMessage(null), 3000)
    } finally {
      setSyncing(false)
    }
  }

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  useEffect(() => {
    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) {
        setUserEmail(user.email || 'Admin')
      }
    }
    checkUser()
  }, [supabase])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  // If on login page, don't show admin chrome
  if (pathname === '/admin/login') {
    return <div className="min-h-[100dvh] bg-neutral-950 text-neutral-100 overflow-x-hidden">{children}</div>
  }

  return (
    <div className="min-h-[100dvh] bg-neutral-950 text-neutral-100 overflow-x-hidden flex flex-col">
      {/* ── Mobile Top Bar ── */}
      <header className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm px-4 py-3 md:hidden sticky top-0 z-40">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="font-display text-lg font-medium tracking-tight text-neutral-100">
            Bikash{' '}
            <span className="text-amber-500 font-sans text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
              Admin
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200 transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* ── Mobile Backdrop Overlay (Click outside to collapse) ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 top-[53px] bg-transparent z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile Nav Drawer ── */}
      {mobileOpen && (
        <div className="fixed top-[53px] left-0 right-0 z-50 md:hidden border-b border-neutral-800 bg-neutral-900/98 backdrop-blur-xl px-4 py-4 space-y-1 shadow-2xl max-h-[calc(100vh-60px)] overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href ||
              (item.href !== '/admin' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-neutral-800 text-neutral-50 border border-neutral-700/60'
                    : 'text-neutral-400 hover:bg-neutral-800/60 hover:text-neutral-200'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-amber-400' : 'text-neutral-500'}`} />
                {item.name}
              </Link>
            )
          })}

          <div className="pt-2">
            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex w-full items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900/90 px-3 py-2 text-xs font-medium text-amber-400 hover:bg-neutral-800 hover:border-amber-500/30 transition-all disabled:opacity-50"
              title="Purge Vercel cache and instantly refresh live website"
            >
              <span className="flex items-center gap-2">
                <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin text-amber-300' : 'text-amber-400'}`} />
                {syncing ? 'Purging Cache...' : syncMessage || 'Sync Live Site'}
              </span>
              <span className="text-[10px] text-neutral-500">Purge CDN</span>
            </button>
          </div>

          <div className="pt-3 border-t border-neutral-800 flex items-center justify-between px-1">
            <div className="min-w-0">
              <p className="text-[10px] text-neutral-500">Signed in as</p>
              <p className="truncate text-xs font-medium text-neutral-300">
                {userEmail || 'admin@bikashbaniya.com'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-200 transition-colors px-2 py-1"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button
                onClick={handleLogout}
                className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-red-400 transition-colors"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Content Layout ── */}
      <div className="flex-1 flex flex-col md:flex-row md:h-[calc(100vh-0px)] md:overflow-hidden">
        {/* Sidebar — desktop only */}
        <aside className="hidden md:flex w-60 border-r border-neutral-800 bg-neutral-900/50 flex-col justify-between p-5 shrink-0 h-full overflow-y-auto">
          <div>
            {/* Logo */}
            <div className="mb-8">
              <Link href="/admin" className="flex items-center gap-2">
                <span className="font-display text-xl font-medium tracking-tight text-neutral-100">
                  Bikash{' '}
                  <span className="text-amber-500 font-sans text-xs uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                    Admin
                  </span>
                </span>
              </Link>
              <p className="mt-1 text-xs text-neutral-400">Content Studio</p>
            </div>

            {/* Navigation links */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/admin' && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-neutral-800 text-neutral-50 shadow-sm border border-neutral-700/60'
                        : 'text-neutral-400 hover:bg-neutral-800/60 hover:text-neutral-200'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-amber-400' : 'text-neutral-500'}`} />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Footer info & logout */}
          <div className="space-y-3 pt-4 border-t border-neutral-800">
            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex w-full items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900/90 px-3 py-2 text-xs font-medium text-amber-400 hover:bg-neutral-800 hover:border-amber-500/30 transition-all disabled:opacity-50"
              title="Purge Vercel cache and instantly refresh live website"
            >
              <span className="flex items-center gap-2">
                <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin text-amber-300' : 'text-amber-400'}`} />
                {syncing ? 'Purging Cache...' : syncMessage || 'Sync Live Site'}
              </span>
              <span className="text-[10px] text-neutral-500">Purge CDN</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between text-xs text-neutral-400 hover:text-neutral-200 transition-colors px-1"
            >
              <span>View Live Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <div className="flex items-center justify-between pt-2">
              <div className="truncate pr-2">
                <p className="text-xs text-neutral-500">Signed in as</p>
                <p className="truncate text-xs font-medium text-neutral-300">
                  {userEmail || 'admin@bikashbaniya.com'}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-red-400 transition-colors"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 w-full min-w-0 bg-neutral-950 p-4 pb-32 sm:p-6 sm:pb-24 md:p-8 md:pb-12 md:overflow-y-auto overscroll-contain">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
