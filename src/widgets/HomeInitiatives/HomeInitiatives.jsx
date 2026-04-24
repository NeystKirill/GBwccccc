import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../shared/hooks/useLang'
import { MotionSection } from '../../shared/animations/MotionSection'
import { initiatives as initiativesApi } from '../../services/api'
import './HomeInitiatives.css'

const LABELS = {
  ru: { eye: 'ИНИЦИАТИВЫ', title: 'Наши инициативы', sub: 'Шесть направлений деятельности GBWC — от аналитики и образования до культурной дипломатии', btn: 'Все инициативы', more: 'Узнать подробнее' },
  en: { eye: 'INITIATIVES', title: 'Our initiatives', sub: 'Six GBWC activity areas — from analytics and education to cultural diplomacy', btn: 'All initiatives', more: 'Learn more' },
  kk: { eye: 'БАСТАМАЛАР', title: 'Біздің бастамаларымыз', sub: 'GBWC-нің алты қызмет бағыты — аналитикадан мәдени дипломатияға дейін', btn: 'Барлық бастамалар', more: 'Толығырақ' },
}

export default function HomeInitiatives({ data }) {
  const { lang, resolveCMS } = useLang()
  const [dynInt, setDynInt] = useState([])
  const lbl   = data || LABELS[lang] || LABELS.ru
  
  useEffect(() => {
    initiativesApi.list({ limit: 12 })
      .then(res => {
        const items = Array.isArray(res) ? res : res.items || []
        if (items.length > 0) setDynInt(items)
      })
      .catch(() => {})
  }, [])
  
  // Helper: extract string from plain string or {ru,en,kk} i18n object
  const t = (val) => {
    if (!val) return ''
    if (typeof val === 'string') return val
    return val[lang] || val.ru || val.en || ''
  }
  
  const getIcon = (item) => {
    if (item.iconType === 'custom' && item.customSvg) {
      return <div dangerouslySetInnerHTML={{ __html: item.customSvg }} />
    }
    
    const color = item.iconColor || '#b8914a'
    const op = (a) => `rgba(${parseInt(color.slice(1,3),16)},${parseInt(color.slice(3,5),16)},${parseInt(color.slice(5,7),16)},${a})`

    if (item.iconType === 'hub') {
      return (
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="5" fill={color}/>
          {[[24,6],[40,16],[40,32],[24,42],[8,32],[8,16]].map(([x,y],i) => (
            <g key={i}>
              <line x1="24" y1="24" x2={x} y2={y} stroke={op(0.35)} strokeWidth="1.5" strokeDasharray="3 2"/>
              <circle cx={x} cy={y} r="3.5" fill={op(0.5)}/>
            </g>
          ))}
        </svg>
      )
    }
    if (item.iconType === 'academy') {
      return (
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="24,8 40,18 24,28 8,18" fill="none" stroke={color} strokeWidth="1.5"/>
          <line x1="40" y1="18" x2="40" y2="30" stroke={op(0.6)} strokeWidth="1.5"/>
          <circle cx="40" cy="32" r="2.5" fill={op(0.7)}/>
          {[0,1,2,3].map(i => (
            <rect key={i} x={10+i*7} y={40-i*6-6} width="5" height={i*6+6} rx="1" fill={op(0.3+i*0.2)}/>
          ))}
        </svg>
      )
    }
    if (item.iconType === 'social') {
      return (
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10,20 Q14,10 24,14 Q34,10 38,20 Q40,30 24,40 Q8,30 10,20Z" fill="none" stroke={op(0.3)} strokeWidth="1.5"/>
          {[[20,22,'А'],[30,18,'С'],[22,32,'У']].map(([cx,cy,l],i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="4" fill={op(0.55)}/>
              <circle cx={cx} cy={cy} r="8" fill="none" stroke={op(0.15)} strokeWidth="1"/>
              <text x={cx} y={cy+3} textAnchor="middle" fontSize="5" fill="rgba(255,255,255,.7)" fontFamily="sans-serif" fontWeight="700">{l}</text>
            </g>
          ))}
        </svg>
      )
    }
    if (item.iconType === 'culture') {
      return (
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="24" cy="22" rx="10" ry="4" fill="none" stroke={op(0.35)} strokeWidth="1.5"/>
          <rect x="19" y="16" width="10" height="13" fill={op(0.1)} stroke={op(0.35)} strokeWidth="1.5"/>
          <path d="M14,29 L34,29 L34,38 L14,38 Z" fill={op(0.07)} stroke={op(0.3)} strokeWidth="1.5"/>
          <line x1="14" y1="29" x2="8" y2="38" stroke={op(0.25)} strokeWidth="1"/>
          <line x1="34" y1="29" x2="40" y2="38" stroke={op(0.25)} strokeWidth="1"/>
          <text x="10" y="22" fontSize="10" fill={op(0.4)} fontFamily="serif">♪</text>
          <text x="32" y="18" fontSize="9" fill={op(0.35)} fontFamily="serif">♫</text>
        </svg>
      )
    }
    if (item.iconType === 'digital') {
      return (
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[[10,10],[22,8],[34,14],[14,24],[26,20],[38,26],[10,36],[24,32],[36,38]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill={op(0.55)}/>
          ))}
          {[[10,10,22,8],[22,8,34,14],[10,10,14,24],[22,8,26,20],[34,14,38,26],[14,24,26,20],[26,20,38,26],[14,24,10,36],[26,20,24,32],[38,26,36,38]].map(([x1,y1,x2,y2],i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={op(0.2)} strokeWidth="1"/>
          ))}
        </svg>
      )
    }

    // Default chart / fallback
    return (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="28" width="6" height="12" rx="1" fill={op(0.6)}/>
        <rect x="18" y="20" width="6" height="20" rx="1" fill={op(0.75)}/>
        <rect x="28" y="12" width="6" height="28" rx="1" fill={op(0.9)}/>
        <rect x="38" y="6" width="6" height="34" rx="1" fill={color}/>
        <line x1="8" y1="42" x2="44" y2="42" stroke={op(0.3)} strokeWidth="1"/>
      </svg>
    )
  }
  
  const items = dynInt.map(item => ({
    ...item,
    icon: getIcon(item)
  }))

  return (
    <section className="hi2">
      <div className="hi2-inner">
        <div className="hi2-card-wrap">

        {/* Header */}
        <MotionSection animation="fadeUp" className="hi2-head">
          <div className="hi2-eyebrow">
            <span className="hi2-eye-gem"/>
            {resolveCMS(lbl.eye)}
          </div>
          <h2 className="hi2-title">{resolveCMS(lbl.title)}</h2>
          <p className="hi2-sub">{resolveCMS(lbl.sub)}</p>
        </MotionSection>

        {/* Grid */}
        <MotionSection animation="fadeUp" delay={0.1}>
          <div className="hi2-grid">
            {items.map((item, i) => (
              <Link
                key={item.id}
                to={`/${lang}/initiatives#initiative-${item.id}`}
                className="hi2-card"
              >
                {/* Number */}
                <div className="hi2-card-num">{item.num}</div>

                {/* Icon */}
                <div className="hi2-card-icon">{item.icon}</div>

                {/* Top accent line — appears on hover */}
                <div className="hi2-card-line"/>

                {/* Content */}
                <div className="hi2-card-tag">{resolveCMS(item.tag)}</div>
                <h3 className="hi2-card-title">{resolveCMS(item.title)}</h3>
                <p className="hi2-card-desc">{resolveCMS(item.desc)}</p>

                {/* Link */}
                <span className="hi2-card-cta">
                  {resolveCMS(lbl.more)}
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12H19M19 12L13 6M19 12L13 18"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </MotionSection>

        </div>{/* hi2-card-wrap */}

        {/* Bottom CTA */}
        <MotionSection animation="fadeUp" delay={0.2}>
          <div className="hi2-footer">
            <Link to={`/${lang}/initiatives`} className="hi2-all-btn">
              {resolveCMS(lbl.btn)}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 12H19M19 12L13 6M19 12L13 18"/>
              </svg>
            </Link>
          </div>
        </MotionSection>

      </div>
    </section>
  )
}
