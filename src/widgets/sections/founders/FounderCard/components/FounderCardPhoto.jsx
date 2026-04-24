import { useState, useEffect } from 'react'

const CAPTIONS = {
  ru: ['I Пленарное заседание', 'II Пленарное заседание', 'III Пленарное заседание'],
  en: ['Plenary Session I',     'Plenary Session II',     'Plenary Session III'],
  kk: ['I Пленарлық отырыс',   'II Пленарлық отырыс',   'III Пленарлық отырыс'],
}

const LABEL = {
  ru: 'С пленарных заседаний',
  en: 'From plenary sessions',
  kk: 'Пленарлық отырыстардан',
}

export default function FounderCardPhoto({ photo, initials, index, sessionSlides = [], lang = 'ru' }) {
  const [active, setActive] = useState(0)
  const [fading, setFading] = useState(false)

  const count = sessionSlides.length || 0

  // Helper to resolve localized fields locally since useLang is parent-bound
  const resolveLocal = (val) => {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      return val[lang] || val.ru || val.en || ''
    }
    return val || ''
  }

  const label = {
    ru: 'С пленарных заседаний',
    en: 'From plenary sessions',
    kk: 'Пленарлық отырыстардан',
  }[lang]

  // Auto-advance every 5 seconds if multiple slides
  useEffect(() => {
    if (count <= 1) return
    const timer = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setActive(prev => (prev + 1) % count)
        setFading(false)
      }, 350)
    }, 5000)
    return () => clearInterval(timer)
  }, [count])

  const goTo = (i) => {
    if (i === active) return
    setFading(true)
    setTimeout(() => { setActive(i); setFading(false) }, 350)
  }

  if (count === 0) {
    return (
      <div className="ldr-photo-col">
        <div className="ldr-photo-side">
          <div className="ldr-photo-bg" />
          <div className="ldr-photo-frame">
            {photo
              ? <img src={photo} alt={initials} className="ldr-photo-img" />
              : <div className="ldr-photo-placeholder"><span className="ldr-photo-initials">{initials}</span></div>
            }
          </div>
          <div className="ldr-photo-corner ldr-photo-corner--tl" />
          <div className="ldr-photo-corner ldr-photo-corner--br" />
          <span className="ldr-photo-index">{index}</span>
        </div>
      </div>
    )
  }

  const slide = sessionSlides[active]

  return (
    <div className="ldr-photo-col">
      <div className="ldr-photo-side">
        <div className="ldr-photo-bg" />
        <div className="ldr-photo-frame">
          {photo
            ? <img src={photo} alt={initials} className="ldr-photo-img" />
            : <div className="ldr-photo-placeholder"><span className="ldr-photo-initials">{initials}</span></div>
          }
        </div>
        <div className="ldr-photo-corner ldr-photo-corner--tl" />
        <div className="ldr-photo-corner ldr-photo-corner--br" />
        <span className="ldr-photo-index">{index}</span>
      </div>

      <div className="ldr-slide">
        <div className="ldr-slide-frame">
          <div className={`ldr-slide-img-wrap${fading ? ' fading' : ''}`}>
            {slide.photo
              ? <img src={slide.photo} alt={resolveLocal(slide.label)} className="ldr-slide-img" />
              : <div className="ldr-slide-placeholder">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(184,145,74,0.4)" strokeWidth="1.2">
                    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>
                  </svg>
                </div>
            }
          </div>
          <div className="ldr-slide-caption">
            <span className="ldr-slide-label-dot" />
            {label}
            <span className="ldr-slide-session-name">{resolveLocal(slide.label)}</span>
          </div>
          {count > 1 && (
            <div className="ldr-slide-progress">
              {sessionSlides.map((_, i) => (
                <button
                  key={i}
                  className={`ldr-slide-pip${i === active ? ' active' : ''}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
