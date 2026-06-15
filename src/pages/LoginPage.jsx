import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate('/dashboard', { replace: true })
    })
  }, [navigate])

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
    if (authError) {
      setError('Invalid email or password. Please try again.')
    } else {
      navigate('/dashboard', { replace: true })
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #2b2470 0%, #383084 60%, #4a3d9e 100%)',
      padding: '20px',
    }}>
      <div style={{ marginBottom: 32, textAlign: 'center' }}>
        <div style={{ fontFamily: 'Playfair Display, serif', color: 'white', fontSize: 24, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>DHANVESTTOR</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>Risk Assessment · Advisor Portal</div>
      </div>

      <form onSubmit={handleLogin} style={{
        background: 'white',
        borderRadius: 20,
        padding: '40px 36px',
        width: '100%',
        maxWidth: 400,
        boxShadow: '0 8px 48px rgba(0,0,0,0.25)',
      }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--purple)', fontSize: 22, marginBottom: 6 }}>Advisor Login</h2>
        <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 28 }}>Sign in to view client assessments</p>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: 6 }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@dhanvesttor.com"
            required
            style={{ width: '100%', border: '1.5px solid var(--border)', borderRadius: 8, padding: '11px 14px', fontSize: 14, color: 'var(--body)', background: 'var(--off-white)', outline: 'none' }}
            onFocus={e => e.target.style.borderColor = 'var(--purple)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: 6 }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            style={{ width: '100%', border: '1.5px solid var(--border)', borderRadius: 8, padding: '11px 14px', fontSize: 14, color: 'var(--body)', background: 'var(--off-white)', outline: 'none' }}
            onFocus={e => e.target.style.borderColor = 'var(--purple)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        {error && (
          <div style={{ background: '#fff5f5', border: '1px solid #fed7d7', borderLeft: '4px solid var(--red)', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#c53030', marginBottom: 16 }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            background: loading ? 'var(--border)' : 'linear-gradient(135deg, var(--purple), var(--pink))',
            color: loading ? 'var(--muted)' : 'white',
            border: 'none',
            padding: '13px',
            borderRadius: 10,
            fontFamily: 'Playfair Display, serif',
            fontSize: 15,
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: loading ? 'none' : '0 4px 16px rgba(56,48,132,0.25)',
            transition: 'all 0.2s',
          }}
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 24, textAlign: 'center' }}>
        For access, contact marketing@dhanvesttor.com
      </div>
    </div>
  )
}
