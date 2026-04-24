import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../shared/hooks/useLang'
import { MotionSection } from '../../shared/animations/MotionSection'
import { leaders as leadersApi } from '../../services/api'
import './HomeKeyPeople.css'

const TYPE_ACCENT = { intl: '#4a7fc1', corp: '#b8914a', govt: '#6b8f71' }
const ROMAN = ['I','II','III']

const LABELS = {
  ru: { label: 'УЧАСТНИКИ', title: 'Ключевые участники', sub: 'Руководители международных организаций, корпораций и государственных институтов на пленарных заседаниях GBWC', cta: 'Все пленарные заседания' },
  en: { label: 'PARTICIPANTS', title: 'Key Participants', sub: 'Leaders of international organisations, corporations and government institutions at GBWC plenary sessions', cta: 'All plenary sessions' },
  kk: { label: 'ҚАТЫСУШЫЛАР', title: 'Негізгі қатысушылар', sub: 'GBWC пленарлық отырыстарына қатысқан басшылар', cta: 'Барлық отырыстар' },
}

function PersonCard({ person, resolveCMS }) {
  const initials = (resolveCMS(person.name) || '').split(' ').slice(0,2).map(w=>w[0]).join('')
  return (
    <div className="hkp-card">
      <div className="hkp-photo">
        <img src={person.photo} alt={resolveCMS(person.name)} loading="lazy"
          onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}/>
        <div className="hkp-initials" style={{display:'none'}}>{initials}</div>
        <div className="hkp-overlay"/>
        <div className="hkp-badges">
          {(person.sessions || []).map(s => <span key={s} className="hkp-badge">{ROMAN[s-1]}</span>)}
        </div>
      </div>
      <div className="hkp-info">
        <div className="hkp-name">{resolveCMS(person.name)}</div>
        <div className="hkp-role" style={{color: TYPE_ACCENT[person.type] || 'var(--gold)'}}>{resolveCMS(person.role || person.title)}</div>
        <div className="hkp-org">{resolveCMS(person.org)}</div>
      </div>
    </div>
  )
}

export default function HomeKeyPeople() {
  const { lang, resolveCMS } = useLang()
  const [leaders, setLeaders] = useState([])
  const lbl = LABELS[lang] || LABELS.ru

  useEffect(() => {
    leadersApi.list({ limit: 100, category: 'participant', published: 'true' })
      .then(res => {
        const items = Array.isArray(res) ? res : res.items || []
        if (items.length > 0) setLeaders(items)
      })
      .catch(() => {})
  }, [])

  return (
    <section className="hkp">
      <div className="hkp-inner">
        <MotionSection animation="fadeUp" className="hkp-head">
          <div className="hkp-eyebrow"><span className="hkp-eye-line"/>{lbl.label}</div>
          <h2 className="hkp-title">{lbl.title}</h2>
          <p className="hkp-sub">{lbl.sub}</p>
        </MotionSection>
        <MotionSection animation="fadeUp" delay={0.1}>
          <div className="hkp-grid">
            {leaders.map((p,i) => <PersonCard key={p.id || i} person={p} resolveCMS={resolveCMS}/>)}
          </div>
        </MotionSection>
        <div className="hkp-more">
          <Link to={`/${lang}/events`} className="lyt-btn lyt-btn--secondary">
            {lbl.cta}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 12H19M19 12L13 6M19 12L13 18"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
