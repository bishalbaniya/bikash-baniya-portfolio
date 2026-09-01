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
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Profile', href: '/admin/profile', icon: User },
  { name: 'Journey', href: '/admin/journey', icon: Compass },
  { name: 'Poetry & Ghazals', href: '/admin/poetry', icon: Feather },
  { name: 'Memories / Gallery', href: '/admin/memories', icon: ImageIcon },
  { name: 'Notebook', href: '/admin/notebook', icon: BookOpen },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const supabase = createClient()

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

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  // If on login page, don't show admin chrome
  if (pathname === '/admin/login') {
    return <div className="min-h-screen bg-neutral-950 text-neutral-100">{children}</div>
  }

  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-neutral-800 bg-neutral-900/50 flex flex-col justify-between p-6">
        <div>
          {/* Logo / Header */}
          <div className="mb-8">
            <Link href="/admin" className="flex items-center gap-2">
              <span className="font-display text-xl font-medium tracking-tight text-neutral-100">
                Bikash <span className="text-amber-500 font-sans text-xs uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">Admin</span>
              </span>
            </Link>
            <p className="mt-1 text-xs text-neutral-400">Digital Journey Content Studio</p>
          </div>

          {/* Navigation links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-neutral-800 text-neutral-50 shadow-sm border border-neutral-700/60'
                      : 'text-neutral-400 hover:bg-neutral-850 hover:text-neutral-200'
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
        <div className="space-y-4 pt-6 border-t border-neutral-800">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between text-xs text-neutral-400 hover:text-neutral-200 transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center justify-between pt-2">
            <div className="truncate pr-2">
              <p className="text-xs text-neutral-500">Signed in as</p>
              <p className="truncate text-xs font-medium text-neutral-300">{userEmail || 'admin@bikashbaniya.com'}</p>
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
      <main className="flex-1 overflow-y-auto bg-neutral-950 p-8">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  )
}
