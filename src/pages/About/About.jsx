import { useEffect, useState } from 'react'
import PageLayout        from '../../shared/ui/PageLayout'
import { useLang }       from '../../shared/hooks/useLang'
import { pages }         from '../../services/api'
import { ABOUT_CONTENT } from '../../entities/about/about.data'
import PageHero          from '../../shared/layout/PageHero/PageHero'
import '../../widgets/sections/about/about.css'

import AboutMandate     from '../../widgets/sections/about/AboutMandate/AboutMandate'
import AboutDirections  from '../../widgets/sections/about/AboutDirections/AboutDirections'
import AboutTimeline    from '../../widgets/sections/about/AboutTimeline/AboutTimeline'
import AboutPrinciples  from '../../widgets/sections/about/AboutPrinciples/AboutPrinciples'
import AboutFounder     from '../../widgets/sections/about/AboutFounder/AboutFounder'
import AboutSecretariat from '../../widgets/sections/about/AboutSecretariat/AboutSecretariat'
import AboutMission     from '../../widgets/sections/about/AboutMission/AboutMission'
import AboutCTA         from '../../widgets/sections/about/AboutCTA/AboutCTA'

export default function About() {
  const { t, lang, resolveCMS } = useLang()
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = t.pages.about
    pages.get('about')
      .then(res => setContent(res.content))
      .catch(err => console.error('Failed to load about content:', err))
      .finally(() => setLoading(false))
  }, [t])

  if (loading) return <div className="lyt-loading" style={{ height: '100vh' }} />

  const staticBase = ABOUT_CONTENT[lang] || ABOUT_CONTENT.ru

  function getActive() {
    if (!content || typeof content !== 'object') return staticBase
    const keys = Object.keys(content)
    if (keys.length === 0) return staticBase

    // Map content to staticBase using resolveCMS
    const resolved = { ...staticBase }
    for (const [k, v] of Object.entries(content)) {
      resolved[k] = resolveCMS(v)
    }
    return resolved
  }

  const active = getActive()

  return (
    <PageLayout>
      <PageHero
        label={active.heroEye || active.hero?.heroEye}
        title={active.heroTitle || active.hero?.heroTitle}
        desc={active.heroDesc || active.hero?.heroDesc}
        stats={(active.stats || []).map(s => ({ value: s.n, label: s.l }))}
      />
      <AboutMandate     eyebrow={active.mandateEye} title={active.mandateTitle} paragraphs={active.mandateParas} cards={active.asideCards} />
      <AboutDirections  eyebrow={active.dirEye} title={active.dirTitle} items={active.dirs} />
      <AboutTimeline    eyebrow={active.timelineEye} title={active.timelineTitle} items={active.timeline} />
      <AboutPrinciples  eyebrow={active.princEye} title={active.princTitle} items={active.princs} />
      <AboutFounder     eyebrow={active.founderEye} name={active.founderTitle} role={active.founderRole} bio={active.founderBio} points={active.founderPoints} photo={active.founderPhoto} />
      <AboutSecretariat eyebrow={active.secretEye} title={active.secretTitle} members={active.team} />
      <AboutMission     eyebrow={active.mvvEye} mission={active.mission?.text || active.mission} vision={active.vision?.text || active.vision} values={active.values} />
      <AboutCTA         text={active.ctaText} initLabel={active.ctaInit} partLabel={active.ctaPart} lang={lang} />
    </PageLayout>
  )
}
