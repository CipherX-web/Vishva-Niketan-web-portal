import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Lock, Mail, ArrowLeft, AlertCircle } from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'
import { isSupabaseConfigured } from '../../lib/supabase'
import handsLogo from '../../assets/hands_logo.png'

export default function AdminLoginPage() {
  const { session, isAdmin, loading, signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!loading && session && isAdmin) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    const { error: signInError } = await signIn(email, password)
    setSubmitting(false)
    if (signInError) {
      setError(signInError)
    }
  }

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-sage-200 bg-white shadow-sm overflow-hidden">
            <img src={handsLogo} alt="Vishva Niketan" className="h-full w-full object-cover scale-110" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-sage-900">Vishva Niketan</h1>
          <p className="mt-1 text-sm font-medium text-sage-600">Admin Content Portal</p>
        </div>

        <div className="rounded-xl border border-cream-300 bg-white p-8 shadow-sm">
          {!isSupabaseConfigured ? (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Supabase environment variables are not configured. Set{' '}
              <code className="font-mono text-xs">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono text-xs">VITE_SUPABASE_PUBLISHABLE_KEY</code> in{' '}
              <code className="font-mono text-xs">frontend/.env.local</code>.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {session && !loading && !isAdmin && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
                  You are signed in as <strong>{session.user.email}</strong>, but your account does not
                  have an admin role yet. An administrator must set your role to{' '}
                  <code className="font-mono text-xs">admin</code> in the{' '}
                  <code className="font-mono text-xs">profiles</code> table.
                </div>
              )}

              <div>
                <label htmlFor="admin-email" className="block text-sm font-semibold text-sage-800 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sage-400" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@vishvaniketan.org"
                    className="w-full rounded-lg border border-cream-300 bg-cream-50/50 py-2.5 pl-10 pr-3 text-sm text-sage-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-sm font-semibold text-sage-800 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sage-400" />
                  <input
                    id="admin-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-cream-300 bg-cream-50/50 py-2.5 pl-10 pr-3 text-sm text-sage-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-sage-800 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage-900 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Signing in...' : 'Sign In to Admin Portal'}
              </button>
            </form>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-600 hover:text-sage-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Vishva Niketan Website
          </Link>
        </div>
      </div>
    </div>
  )
}
