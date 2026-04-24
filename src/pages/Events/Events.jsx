import { useEffect, useState } from 'react'
import PageLayout          from '../../shared/ui/PageLayout'
import { useLang }         from '../../shared/hooks/useLang'
import { sessions as sessionsApi, pages } from '../../services/api'
import { SESSIONS, EVENTS_LABELS } from '../../entities/events/events.data'
import PageHero       from '../../shared/layout/PageHero/PageHero'
import EventsTimeline from '../../widgets/sections/events/EventsTimeline/EventsTimeline'
import SessionDetail  from '../../widgets/sections/events/SessionDetail/SessionDetail'
import '../../widgets/sections/events/events.css'

export default function Events() {
  const { t, lang } = useLang()
  const [sessionList, setSessionList] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [labels, setLabels] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = t.pages.events
    
    Promise.all([
      sessionsApi.list({ sort: 'sort_order' }),
      pages.get('events').catch(() => null)
    ]).then(([resSessions, resPage]) => {
      const s = Array.isArray(resSessions) ? resSessions : resSessions?.items || []
      setSessionList(s)
      if (s.length > 0) {
        // Find session with slug or numeral or id
        setActiveId(s[s.length - 1].id) 
      }
      if (resPage) setLabels(resPage.content)
    }).finally(() => setLoading(false))
  }, [t])

  if (loading) return <div className="lyt-loading" style={{ height: '100vh' }} />

  const lbl = labels?.[lang] || labels?.ru || EVENTS_LABELS[lang] || EVENTS_LABELS.ru
  
  // Merge logic: start with API sessions, append static ones not in API
  const dynamicSessions = sessionList || []
  const staticSessions = SESSIONS.filter(s => 
    !dynamicSessions.some(d => d.numeral === s.numeral || d.id === s.id)
  )
  const dataList = [...dynamicSessions, ...staticSessions].sort((a,b) => (a.year || 0) - (b.year || 0))

  const currentActive = dataList.find(s => s.id === activeId) || dataList[dataList.length - 1]
  const isApiSess = dynamicSessions.some(s => s.id === currentActive?.id)

  // Map API session to frontend expected format if it came from DB
  const mappedSession = (currentActive && isApiSess) ? {
    ...currentActive,
    title: currentActive.theme?.[lang] || currentActive.theme?.ru,
    desc: currentActive.description?.[lang] || currentActive.description?.ru,
    dateValue: currentActive.date?.[lang] || currentActive.date?.ru,
    locValue: currentActive.location?.[lang] || currentActive.location?.ru,
    contextValue: currentActive.context?.[lang] || currentActive.context?.ru,
    topics: currentActive.topics?.[lang] || currentActive.topics?.ru || [],
    results: currentActive.results?.[lang] || currentActive.results?.ru || [],
  } : currentActive

  const heroStats = [
    { value: String(dataList.length), label: lang==='ru'?'Заседания':lang==='en'?'Sessions':'Отырыс' },
    { value: '13+', label: lang==='ru'?'Стран':lang==='en'?'Countries':'Ел' },
    { value: '50+', label: lang==='ru'?'Участников':lang==='en'?'Participants':'Қатысушы' },
  ]

  return (
    <PageLayout>
      <PageHero label={lbl.eyebrow} title={lbl.heroTitle} desc={lbl.heroDesc} stats={heroStats} />
      <EventsTimeline sessions={dataList} activeId={activeId} onSelect={setActiveId} />
      <SessionDetail  session={mappedSession} lang={lang} labels={lbl} />
    </PageLayout>
  )
}
