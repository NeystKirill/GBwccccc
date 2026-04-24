import { useEffect, useState } from 'react'
import PageLayout   from '../../shared/ui/PageLayout'
import { useLang }  from '../../shared/hooks/useLang'
import { partners as partnersApi, pages } from '../../services/api'
import { PARTNERS as STATIC_PARTNERS } from '../../entities/partners/partners.data'
import { LABELS as STATIC_LABELS }   from '../../entities/partners/partners.labels'
import PageHero     from '../../shared/layout/PageHero/PageHero'
import PartnersGrid from '../../widgets/sections/partners/PartnersGrid/PartnersGrid'
import '../../widgets/sections/partners/partners.css'

export default function Partners() {
  const { t, lang } = useLang()
  const [partnerMap, setPartnerMap] = useState(null)
  const [pageData, setPageData] = useState(null)
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = t.pages.partners
    
    Promise.all([
      partnersApi.list({ limit: 200 }).catch(() => null),
      pages.get('partners').catch(() => null)
    ]).then(([resPartners, resPage]) => {
      const items = Array.isArray(resPartners) ? resPartners : resPartners?.items || []
      if (items.length > 0) {
        const grouped = { intl: [], corp: [], natl: [], inst: [] }
        items.forEach(item => {
          if (grouped[item.type]) grouped[item.type].push({
            ...item,
            logo: item.logo_url || item.logo,
            // Keep full/rep as objects so PartnerCard can use [lang]
            full: item.full || { ru: item.name },
            rep: item.rep || {}
          })
        })
        setPartnerMap(grouped)
      }
      if (resPage) setPageData(resPage.content)
    }).finally(() => setLoading(false))
  }, [lang]) // Re-run if lang changes

  if (loading) return <div className="lyt-loading" style={{ height: '100vh' }} />

  const lbl = pageData?.[lang] || pageData?.ru || STATIC_LABELS[lang] || STATIC_LABELS.ru
  
  // Merge logic: start with API data, append static ones that aren't in API by name
  const pData = { intl: [], corp: [], natl: [], inst: [] }
  const dynamic = partnerMap || { intl: [], corp: [], natl: [], inst: [] }
  
  Object.keys(pData).forEach(key => {
    const dynItems = dynamic[key] || []
    const statItems = (STATIC_PARTNERS[key] || []).filter(s => 
      !dynItems.some(d => d.name.trim().toLowerCase() === s.name.trim().toLowerCase())
    )
    pData[key] = [...dynItems, ...statItems]
  })

  const cats = [
    { key:'intl', title:lbl.intlTitle, desc:lbl.intlDesc, items:pData.intl || [], num:'01' },
    { key:'corp', title:lbl.corpTitle, desc:lbl.corpDesc, items:pData.corp || [], num:'02' },
    { key:'natl', title:lbl.natlTitle, desc:lbl.natlDesc, items:pData.natl || [], num:'03' },
    { key:'inst', title:lbl.instTitle, desc:lbl.instDesc, items:pData.inst || [], num:'04' },
  ]
  
  const displayed = filter === 'all' ? cats : cats.filter(c => c.key === filter)
  const total = cats.reduce((s, c) => s + c.items.length, 0)

  const heroStats = (pageData?.stats || []).length > 0
    ? pageData.stats.map(s => ({ value: s.value, label: s.label[lang] || s.label.ru || s.label }))
    : [
        { value: `${total}+`, label: lang === 'ru' ? 'Всего партнёров' : lang === 'en' ? 'Total Partners' : 'Барлық серіктес' },
        { value: pData.intl?.length || 0, label: lbl.intlTitle },
        { value: pData.corp?.length || 0, label: lbl.corpTitle },
        { value: pData.natl?.length || 0, label: lbl.natlTitle },
      ]

  return (
    <PageLayout>
      <PageHero 
        label={lbl.eyebrow} 
        title={lbl.heroTitle} 
        desc={lbl.heroDesc} 
        stats={heroStats} 
        image={pageData?.image}
      />
      <div className="part2-filters-bar">
        <div className="part2-filters-inner">
          {[{k:'all',label:lbl.filterAll},{k:'intl',label:lbl.filterIntl},{k:'corp',label:lbl.filterCorp},{k:'natl',label:lbl.filterNatl},{k:'inst',label:lbl.filterInst}].map(f => (
            <button key={f.k} className={`part2-filter-btn${filter===f.k?' active':''}`} onClick={()=>setFilter(f.k)}>{f.label}</button>
          ))}
        </div>
      </div>
      <PartnersGrid cats={displayed} lang={lang} lbl={lbl} />
      <section className="part2-coop">
        <div className="part2-coop-inner">
          <div className="part2-section-head">
            <div className="part2-eyebrow-line"><span className="part2-eyebrow-gem"/>{lbl.coopLabel}</div>
            <h2 className="part2-section-title">{lbl.coopTitle}</h2>
          </div>
          <div className="part2-coop-grid">
            {(lbl.coopItems || []).map((item,i) => (
              <div key={i} className="part2-coop-card">
                <span className="part2-coop-num">{String(i+1).padStart(2,'0')}</span>
                <span className="part2-coop-title">{item.title}</span>
                <p className="part2-coop-text">{item.desc}</p>
                <div className="part2-coop-bar"/>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="part2-cta">
        <div className="part2-cta-bg"/>
        <div className="part2-cta-inner">
          <div className="part2-cta-eyebrow"><span className="part2-cta-gem"/>GBWC</div>
          <h2 className="part2-cta-title">{lbl.ctaTitle}</h2>
          <p className="part2-cta-text">{lbl.ctaText}</p>
          <a href={`mailto:${lbl.ctaEmail}`} className="part2-cta-btn">{lbl.ctaBtn}</a>
        </div>
      </section>
    </PageLayout>
  )
}
