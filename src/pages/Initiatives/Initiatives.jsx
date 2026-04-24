import { useEffect, useState } from 'react'
import PageLayout    from '../../shared/ui/PageLayout'
import { useLang }   from '../../shared/hooks/useLang'
import { initiatives as initApi, pages } from '../../services/api'
import { INITIATIVES_CONTENT } from '../../entities/initiatives/initiatives.data'
import PageHero        from '../../shared/layout/PageHero/PageHero'
import InitiativesList from '../../widgets/sections/initiatives/InitiativesList/InitiativesList'
import '../../widgets/sections/initiatives/initiatives.css'

export default function Initiatives() {
  const { t, lang } = useLang()
  const [initList, setInitList] = useState([])
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = t.pages.initiatives
    
    Promise.all([
      initApi.list({ sort: 'sort_order' }).catch(() => null),
      pages.get('initiatives').catch(() => null)
    ]).then(([resInits, resPage]) => {
      setInitList(Array.isArray(resInits) ? resInits : resInits?.items || [])
      if (resPage) setPageData(resPage.content)
    }).finally(() => setLoading(false))
  }, [t])

  if (loading) return <div className="lyt-loading" style={{ height: '100vh' }} />

  const d = INITIATIVES_CONTENT[lang] || INITIATIVES_CONTENT.ru
  const activeLabels = pageData?.[lang] || pageData?.ru || d
  
  // Merge logic: start with API items, append static ones not in API
  const dynamicItems = initList.map(item => ({
    ...item,
    title: item.title?.[lang] || item.title?.ru,
    tag: item.tag?.[lang] || item.tag?.ru,
    desc: item.description?.[lang] || item.description?.ru,
    details: item.details?.[lang] || item.details?.ru,
    tasks: item.tasks?.[lang] || item.tasks?.ru || [],
  }))

  const staticItems = (d.items || []).filter(s => 
    !dynamicItems.some(d => (d.slug && d.slug.trim().toLowerCase() === s.id.trim().toLowerCase()) || d.id === s.id)
  )
  
  const mappedItems = [...dynamicItems, ...staticItems]

  const stats = [
    { value: mappedItems.length,  label: lang==='ru'?'Инициатив':lang==='en'?'Initiatives':'Бастамалар' },
    { value: '3',        label: lang==='ru'?'Пленарных заседания':lang==='en'?'Plenary sessions':'Пленарлық отырыс' },
    { value: '13+',      label: lang==='ru'?'Стран-партнёров':lang==='en'?'Partner countries':'Серіктес ел' },
  ]

  return (
    <PageLayout>
      <PageHero label={activeLabels.eyebrow} title={activeLabels.heroTitle} desc={activeLabels.heroDesc} stats={stats} />
      <section className="init2-intro">
        <div className="init2-inner">
          <p className="init2-intro-text">{activeLabels.intro}</p>
        </div>
      </section>
      <InitiativesList items={mappedItems} tasksLabel={activeLabels.tasksLabel} lang={lang} />
      <section className="init2-partnership">
        <div className="init2-partnership-inner">
          <div className="init2-eyebrow-row"><span className="init2-eyebrow-gem" />{activeLabels.partnershipLabel}</div>
          <h2 className="init2-partnership-title">{activeLabels.partnershipTitle}</h2>
          <p className="init2-partnership-text">{activeLabels.partnershipText}</p>
        </div>
      </section>
      <section className="init2-cta">
        <div className="init2-cta-bg" />
        <div className="init2-cta-inner">
          <div className="init2-cta-eyebrow"><span className="init2-cta-gem" />GBWC</div>
          <h2 className="init2-cta-title">{activeLabels.ctaTitle}</h2>
          <p className="init2-cta-text">{activeLabels.ctaText}</p>
          <a href={`mailto:${activeLabels.ctaEmail}`} className="init2-cta-btn">{activeLabels.ctaBtn}</a>
        </div>
      </section>
    </PageLayout>
  )
}
