'use client'

import React, { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Lock, Mail, Loader2, ArrowRight } from 'lucide-react'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectPath = searchParams.get('redirect') || '/admin'
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (signInError || !data.user) {
        if (signInError?.code === 'invalid_credentials') {
          setError('The email or password is incorrect.')
        } else if (signInError?.code === 'email_not_confirmed') {
          setError('Confirm your email before signing in.')
        } else if (signInError?.status === 429) {
          setError('Too many sign-in attempts. Wait a moment and try again.')
        } else {
          setError('Sign-in is unavailable right now. Please try again.')
        }
        return
      }

      if (data.user.app_metadata.role !== 'admin') {
        await supabase.auth.signOut({ scope: 'local' })
        setError('This account needs the administrator role to access the CMS.')
        return
      }

      router.replace(/^\/admin(\/[a-z]+)?$/.test(redirectPath) ? redirectPath : '/admin')
      router.refresh()
    } catch {
      setError('Sign-in is unavailable right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md space-y-10">
      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl font-normal tracking-tight text-neutral-900 italic">
          Bikash Baniya
        </h1>
        <h2 className="text-sm font-sans tracking-widest uppercase text-neutral-600">Content Studio</h2>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-soft">
        {error && (
          <div role="alert" className="mb-6 rounded-lg border border-red-900/10 bg-red-50 p-3.5 text-xs text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-sans font-medium uppercase tracking-wider text-neutral-600"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-600/60" />
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="author@bikashbaniya.com"
                className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm text-neutral-900 placeholder:text-neutral-600/40 focus:border-amber-700/30 focus:outline-none focus:ring-1 focus:ring-amber-700/30 transition-all font-sans"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-sans font-medium uppercase tracking-wider text-neutral-600"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-600/60" />
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm text-neutral-900 placeholder:text-neutral-600/40 focus:border-amber-700/30 focus:outline-none focus:ring-1 focus:ring-amber-700/30 transition-all font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 py-2.5 text-sm font-sans font-medium text-neutral-50 transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 focus:ring-offset-neutral-50 disabled:opacity-50 cursor-pointer mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Entering Studio...</span>
              </>
            ) : (
              <>
                <span>Enter Studio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>
      </div>

      <div className="text-center">
        <p className="text-[11px] font-sans text-neutral-600">
          Protected by Supabase Auth &amp; Row Level Security.
        </p>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4 sm:p-8">
      <Suspense
        fallback={
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-amber-700/40" />
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  )
}
