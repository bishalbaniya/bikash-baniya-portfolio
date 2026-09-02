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
        email,
        password,
      })

      if (signInError) {
        throw signInError
      }

      if (data?.user) {
        router.push(redirectPath)
        router.refresh()
      }
    } catch (err: unknown) {
      console.error('Login error:', err)
      setError(err instanceof Error ? err.message : 'Invalid login credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md space-y-10">
      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl font-normal tracking-tight text-journey-text italic">
          Bikash Baniya
        </h1>
        <h2 className="text-sm font-sans tracking-widest uppercase text-journey-muted">
          Content Studio
        </h2>
      </div>

      <div className="rounded-2xl border border-journey-border bg-journey-elevated p-8 shadow-soft">
        {error && (
          <div className="mb-6 rounded-lg border border-red-900/10 bg-red-50 p-3.5 text-xs text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1.5">
            <label className="block text-xs font-sans font-medium uppercase tracking-wider text-journey-muted">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-journey-muted/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="author@bikashbaniya.com"
                className="w-full rounded-lg border border-journey-border bg-journey-bg py-2.5 pl-10 pr-4 text-sm text-journey-text placeholder:text-journey-muted/40 focus:border-amber-700/30 focus:outline-none focus:ring-1 focus:ring-amber-700/30 transition-all font-sans"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-sans font-medium uppercase tracking-wider text-journey-muted">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-journey-muted/60" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-journey-border bg-journey-bg py-2.5 pl-10 pr-4 text-sm text-journey-text placeholder:text-journey-muted/40 focus:border-amber-700/30 focus:outline-none focus:ring-1 focus:ring-amber-700/30 transition-all font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-lg bg-journey-text py-2.5 text-sm font-sans font-medium text-journey-bg transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-journey-text focus:ring-offset-2 focus:ring-offset-journey-bg disabled:opacity-50 cursor-pointer mt-2"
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
        <p className="text-[11px] font-sans text-journey-muted">
          Protected by Supabase Auth &amp; Row Level Security.
        </p>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-journey-bg p-4 sm:p-8">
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
