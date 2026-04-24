import '../founders.css'
import FounderCardPhoto from './components/FounderCardPhoto'
import FounderCardBio   from './components/FounderCardBio'

export default function FounderCard({ leader, lang, idx }) {
  const reversed = idx % 2 === 1
  
  // Helper to get localized field with fallback
  const get = (field) => {
    if (!leader[field]) return null
    return leader[field][lang] || leader[field]['ru'] || null
  }

  return (
    <div className={`ldr-block${reversed ? ' ldr-block--reversed' : ''}`}>
      <FounderCardPhoto
        photo={leader.photo}
        initials={leader.initials}
        index={leader.index}
        sessionSlides={leader.sessionSlides || []}
        lang={lang}
      />
      <FounderCardBio
        name={get('name')}
        positions={get('positions') || []}
        bio={get('bio')}
        decree={get('decree')}
        competencies={get('competencies')}
        competenciesLabel={get('competenciesLabel')}
        gbwc={get('gbwc')}
        gbwcLabel={get('gbwcLabel')}
      />
    </div>
  )
}

