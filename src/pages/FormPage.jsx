import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { QUESTIONS, PROFILES, scoreToProfile } from '../lib/questions'
import styles from './FormPage.module.css'

// Score helper for Q6 numeric input
function surplusScore(val) {
  const n = parseInt(val, 10)
  if (!n || n <= 0) return 0
  if (n < 25000) return 1
  if (n <= 100000) return 2
  return 3
}

export default function FormPage() {
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [clientDob, setClientDob] = useState('')
  const [investAmt, setInvestAmt] = useState('')
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const answered = Object.keys(answers).filter(k => answers[k]?.score > 0 || (answers[k]?.idxs && answers[k].idxs.length > 0)).length
  const allAnswered = answered === QUESTIONS.length

  function toggleMulti(qId, optIdx) {
    setAnswers(prev => {
      const cur = prev[qId]?.idxs || []
      const idxs = cur.includes(optIdx) ? cur.filter(i => i !== optIdx) : [...cur, optIdx]
      const q = QUESTIONS.find(q => q.id === qId)
      const score = idxs.length === 0 ? 0 : Math.max(...idxs.map(i => q.options[i].score))
      return { ...prev, [qId]: { score, idxs } }
    })
  }

  function setNumeric(qId, value) {
    const cleaned = value.replace(/\D/g, '')
    setAnswers(prev => ({ ...prev, [qId]: { score: surplusScore(cleaned), value: cleaned } }))
  }

  async function handleSubmit() {
    if (!clientName.trim()) { setError('Please enter your full name.'); return }
    if (!clientEmail.trim()) { setError('Please enter your email address.'); return }
    if (!clientDob) { setError('Please enter your date of birth.'); return }
    if (!allAnswered) { setError('Please answer all 10 questions.'); return }
    setError('')
    setSubmitting(true)

    const totalScore = Object.values(answers).reduce((a, b) => a + (b.score || 0), 0)
    const profile = scoreToProfile(totalScore)
    const profileData = PROFILES[profile]

    const { error: dbError } = await supabase.from('assessments').insert([{
      client_name: clientName.trim(),
      client_email: clientEmail.trim(),
      client_dob: clientDob || null,
      investment_amount: investAmt.trim() || null,
      answers_json: answers,
      score: totalScore,
      profile,
      allocation: profileData.allocText,
    }])

    if (dbError) {
      setError('Something went wrong saving your assessment. Please try again.')
      console.error(dbError)
      setSubmitting(false)
      return
    }

    setSubmitted(true)
    setSubmitting(false)
  }

  if (submitted) return <ThankYou clientName={clientName} />

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.brand}>DHANVESTTOR</span>
        <span className={styles.headerRight}>Client Risk Assessment</span>
      </header>

      <div className={styles.hero}>
        <div className={styles.heroPill}>Personal Investment Assessment</div>
        <h1>Tell us about your <span>financial goals</span></h1>
        <p>Answer 10 short questions so we can understand your investment goals and risk appetite. There are no right or wrong answers — just be honest.</p>
      </div>

      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.sectionTitle}>Your Details</div>
          <div className={styles.fieldsRow}>
            <div className={styles.fieldGroup}>
              <label>Full Name *</label>
              <input value={clientName} onChange={e => setClientName(e.target.value)} placeholder="e.g. Priya Sharma" required />
            </div>
            <div className={styles.fieldGroup}>
              <label>Email Address *</label>
              <input type="email" value={clientEmail} onChange={e => setClientEmail(e.target.value)} placeholder="your@email.com" required />
            </div>
            <div className={styles.fieldGroup}>
              <label>Date of Birth *</label>
              <div className={styles.dobWrap}>
                <input
                  type="date"
                  value={clientDob}
                  onChange={e => setClientDob(e.target.value)}
                  max={today}
                  required
                  className={styles.dobInput}
                />
              </div>
            </div>
            <div className={styles.fieldGroup}>
              <label>Investment Amount (₹) <span className={styles.optionalTag}>optional</span></label>
              <input value={investAmt} onChange={e => setInvestAmt(e.target.value)} placeholder="e.g. 25,00,000" />
            </div>
          </div>
        </div>

        <div className={styles.progressWrap}>
          <span className={styles.progressLabel}>Questions answered</span>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${(answered / 10) * 100}%` }} />
          </div>
          <span className={styles.progressCount}>{answered} / 10</span>
        </div>

        <div className={styles.questions}>
          {QUESTIONS.map(q => {
            const isAnswered = answers[q.id]?.score > 0 || (answers[q.id]?.idxs && answers[q.id].idxs.length > 0)
            return (
              <div key={q.id} className={`${styles.qCard} ${isAnswered ? styles.answered : ''}`}>
                <div className={styles.qHeader}>
                  <div className={`${styles.qNum} ${isAnswered ? styles.qNumActive : ''}`}>{q.id}</div>
                  <div className={styles.qText}>
                    {q.text}
                    {q.multi && <span className={styles.multiHint}> (select all that apply)</span>}
                  </div>
                  <div className={`${styles.qTag} ${q.tagClass === 'risk' ? styles.tagRisk : q.tagClass === 'horizon' ? styles.tagHorizon : ''}`}>{q.tag}</div>
                </div>

                {q.custom === 'numeric' && (
                  <div className={styles.numericWrap}>
                    <span className={styles.rupeePrefix}>₹</span>
                    <input
                      className={styles.numericInput}
                      type="text"
                      inputMode="numeric"
                      placeholder="Enter amount (e.g. 50000)"
                      value={answers[q.id]?.value || ''}
                      onChange={e => setNumeric(q.id, e.target.value)}
                    />
                    {answers[q.id]?.score > 0 && (
                      <span className={styles.numericHint}>
                        {answers[q.id].score === 1 ? 'Below ₹25,000' : answers[q.id].score === 2 ? '₹25,000 – ₹1 Lakh' : 'Above ₹1 Lakh'}
                      </span>
                    )}
                  </div>
                )}

                {q.multi && (
                  <div className={`${styles.opts} ${q.cols === 2 ? styles.optsTwo : ''}`}>
                    {q.options.map((opt, i) => {
                      const isChecked = answers[q.id]?.idxs?.includes(i) || false
                      return (
                        <button
                          key={i}
                          className={styles.opt}
                          onClick={() => toggleMulti(q.id, i)}
                          style={{
                            borderColor: isChecked ? 'var(--purple)' : '',
                            background: isChecked ? 'var(--lt-purple)' : '',
                          }}
                        >
                          <div className={`${styles.optCheck} ${isChecked ? styles.optCheckActive : ''}`}>
                            {isChecked && <span>v</span>}
                          </div>
                          <span className={styles.optLabel}>{opt.label}</span>
                        </button>
                      )
                    })}
                  </div>
                )}

                {!q.multi && !q.custom && (
                  <div className={`${styles.opts} ${q.cols === 2 ? styles.optsTwo : ''}`}>
                    {q.options.map((opt, i) => {
                      const isSelected = answers[q.id]?.idx === i
                      return (
                        <button
                          key={i}
                          className={styles.opt}
                          onClick={() => setAnswers(prev => ({ ...prev, [q.id]: { score: opt.score, idx: i } }))}
                          style={{
                            borderColor: isSelected ? 'var(--purple)' : '',
                            background: isSelected ? 'var(--lt-purple)' : '',
                          }}
                        >
                          <div className={`${styles.optDot} ${isSelected ? styles.optDotActive : ''}`} />
                          <span className={styles.optLabel}>{opt.label}</span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {error && <div className={styles.errorMsg}>{error}</div>}

        <div className={styles.submitWrap}>
          <button
            className={styles.btnSubmit}
            onClick={handleSubmit}
            disabled={submitting || !allAnswered || !clientName.trim() || !clientEmail.trim() || !clientDob}
          >
            {submitting ? 'Submitting...' : 'Submit Assessment'}
          </button>
          {!allAnswered && <p className={styles.hint}>Please answer all {10 - answered} remaining question{10 - answered !== 1 ? 's' : ''} to continue</p>}
        </div>
      </div>

      <footer className={styles.footer}>
        <strong>Dhanvesttor</strong> - SEBI Registered Investment Adviser &nbsp;|&nbsp; Your responses are confidential and used only for portfolio planning.
      </footer>
    </div>
  )
}

function ThankYou({ clientName }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--off-white)', padding: '40px 20px', textAlign: 'center' }}>
      <div style={{ background: 'white', borderRadius: 20, padding: '48px 40px', maxWidth: 480, boxShadow: '0 4px 32px rgba(56,48,132,0.10)', border: '1px solid var(--border)' }}>
        <div style={{ width: 64, height: 64, background: 'var(--lt-purple)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 28 }}>OK</div>
        <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--purple)', fontSize: 26, marginBottom: 12 }}>Thank you, {clientName}!</h2>
        <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.7 }}>
          Your investment assessment has been submitted. Our advisor will review your responses and get in touch with a personalised portfolio recommendation.
        </p>
        <div style={{ marginTop: 28, padding: '14px 20px', background: 'var(--lt-purple)', borderRadius: 10, fontSize: 13, color: 'var(--purple)', fontWeight: 500 }}>
          Dhanvesttor - Her Money, Her Growth
        </div>
      </div>
    </div>
  )
}
