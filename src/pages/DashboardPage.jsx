import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { PROFILES } from '../lib/questions'
import styles from './DashboardPage.module.css'

const PROFILE_COLORS = {
  Conservative: { bg: '#ede9ff', color: '#383084' },
  Moderate:     { bg: '#fffbea', color: '#b8860b' },
  Growth:       { bg: '#edfbf4', color: '#0f9d6b' },
  Aggressive:   { bg: '#fff0f5', color: '#de4d7a' },
}

export default function DashboardPage() {
  const [assessments, setAssessments] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterProfile, setFilterProfile] = useState('All')
  const [selected, setSelected] = useState(null)
  const [userEmail, setUserEmail] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserEmail(data?.user?.email || ''))
    fetchAssessments()
  }, [])

  async function fetchAssessments() {
    setLoading(true)
    const { data, error } = await supabase
      .from('assessments')
      .select('*')
      .order('submitted_at', { ascending: false })
    if (!error) setAssessments(data || [])
    setLoading(false)
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    navigate('/login', { replace: true })
  }

  const filtered = assessments.filter(a => {
    const matchSearch = a.client_name?.toLowerCase().includes(search.toLowerCase()) ||
                        a.client_email?.toLowerCase().includes(search.toLowerCase())
    const matchProfile = filterProfile === 'All' || a.profile === filterProfile
    return matchSearch && matchProfile
  })

  // Stats
  const stats = ['Conservative', 'Moderate', 'Growth', 'Aggressive'].map(p => ({
    profile: p,
    count: assessments.filter(a => a.profile === p).length,
    pct: assessments.length ? Math.round((assessments.filter(a => a.profile === p).length / assessments.length) * 100) : 0,
  }))

  function formatDate(iso) {
    if (!iso) return '—'
    return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.brand}>DHANVESTTOR</span>
          <span className={styles.headerSub}>Risk Assessment Dashboard</span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.userEmail}>{userEmail}</span>
          <button className={styles.btnSignOut} onClick={handleSignOut}>Sign Out</button>
        </div>
      </header>

      <div className={styles.container}>
        {/* Stats row */}
        <div className={styles.statsRow}>
          <div className={styles.statCard} style={{ background: 'var(--lt-purple)', borderColor: 'rgba(56,48,132,0.15)' }}>
            <div className={styles.statNum}>{assessments.length}</div>
            <div className={styles.statLabel}>Total Submissions</div>
          </div>
          {stats.map(s => (
            <div key={s.profile} className={styles.statCard} style={{ background: PROFILE_COLORS[s.profile].bg, borderColor: 'rgba(0,0,0,0.06)' }}>
              <div className={styles.statNum} style={{ color: PROFILE_COLORS[s.profile].color }}>{s.count}</div>
              <div className={styles.statLabel}>{s.profile}</div>
              <div className={styles.statPct} style={{ color: PROFILE_COLORS[s.profile].color }}>{s.pct}%</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className={styles.filtersRow}>
          <input
            className={styles.searchInput}
            placeholder="Search by client name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className={styles.profileFilters}>
            {['All', 'Conservative', 'Moderate', 'Growth', 'Aggressive'].map(p => (
              <button
                key={p}
                className={`${styles.filterBtn} ${filterProfile === p ? styles.filterBtnActive : ''}`}
                onClick={() => setFilterProfile(p)}
                style={filterProfile === p && p !== 'All' ? { background: PROFILE_COLORS[p]?.bg, color: PROFILE_COLORS[p]?.color, borderColor: PROFILE_COLORS[p]?.color } : {}}
              >
                {p}
              </button>
            ))}
          </div>
          <button className={styles.btnRefresh} onClick={fetchAssessments} title="Refresh">↻</button>
        </div>

        {/* Table */}
        <div className={styles.tableWrap}>
          {loading ? (
            <div className={styles.loadingMsg}>Loading assessments…</div>
          ) : filtered.length === 0 ? (
            <div className={styles.emptyMsg}>No assessments found{search ? ` for "${search}"` : ''}.</div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Client Name</th>
                  <th>Email</th>
                  <th>Investment Amt.</th>
                  <th>Score</th>
                  <th>Profile</th>
                  <th>Submitted</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(a => (
                  <tr key={a.id} className={styles.tableRow} onClick={() => setSelected(a)}>
                    <td className={styles.clientName}>{a.client_name}</td>
                    <td className={styles.muted}>{a.client_email || '—'}</td>
                    <td className={styles.muted}>{a.investment_amount ? `₹${a.investment_amount}` : '—'}</td>
                    <td><span className={styles.score}>{a.score} / 30</span></td>
                    <td>
                      <span className={styles.profileBadge} style={PROFILE_COLORS[a.profile] ? { background: PROFILE_COLORS[a.profile].bg, color: PROFILE_COLORS[a.profile].color } : {}}>
                        {a.profile}
                      </span>
                    </td>
                    <td className={styles.muted}>{formatDate(a.submitted_at)}</td>
                    <td><span className={styles.viewLink}>View →</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Detail modal */}
      {selected && <DetailModal assessment={selected} onClose={() => setSelected(null)} formatDate={formatDate} />}
    </div>
  )
}

function DetailModal({ assessment: a, onClose, formatDate }) {
  const profile = PROFILES[a.profile]
  const colors = PROFILE_COLORS[a.profile] || { bg: '#ede9ff', color: '#383084' }

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.modalClose} onClick={onClose}>✕</button>

        {/* Modal header */}
        <div className={styles.modalHeader}>
          <div>
            <div className={styles.modalClientName}>{a.client_name}</div>
            <div className={styles.modalMeta}>
              {a.client_email && <span>{a.client_email}</span>}
              {a.investment_amount && <span>₹{a.investment_amount}</span>}
              <span>{formatDate(a.submitted_at)}</span>
            </div>
          </div>
          <div className={styles.scoreCircle}>
            <div className={styles.scoreNum}>{a.score}</div>
            <div className={styles.scoreMax}>/ 30</div>
          </div>
        </div>

        {/* Profile */}
        <div className={styles.profileSection} style={{ background: colors.bg, borderColor: colors.color + '30' }}>
          <div className={styles.profileName} style={{ color: colors.color }}>{a.profile} Investor</div>
          <div className={styles.profileTagline}>{profile?.tagline}</div>
        </div>

        {/* Allocation */}
        <div className={styles.modalSection}>
          <div className={styles.modalSectionTitle}>Recommended Asset Allocation</div>
          <div className={styles.allocText}>{a.allocation}</div>
          {profile?.alloc.map(al => (
            <div key={al.label} className={styles.allocRow}>
              <div className={styles.allocLabel}>{al.label}</div>
              <div className={styles.allocBarOuter}>
                <div className={styles.allocBarInner} style={{ width: `${al.pct}%`, background: al.color }} />
              </div>
              <div className={styles.allocPct}>{al.pct}%</div>
            </div>
          ))}
        </div>

        {/* Insights */}
        {profile?.insights && (
          <div className={styles.modalSection}>
            <div className={styles.modalSectionTitle}>Key Insights</div>
            {profile.insights.map((ins, i) => (
              <div key={i} className={styles.insightRow}>
                <div className={styles.insightDot} style={{ background: ins.dot === 'good' ? 'var(--green)' : ins.dot === 'warn' ? 'var(--yellow)' : 'var(--pink)' }} />
                <span>{ins.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
