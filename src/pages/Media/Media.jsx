import { useEffect, useState } from 'react'
import PageLayout   from '../../shared/ui/PageLayout'
import { useLang }  from '../../shared/hooks/useLang'
import { media as mediaApi, pages } from '../../services/api'
import { ARTICLES as STATIC_ARTICLES } from '../../entities/media/media.data'
import { LABELS, CATEGORIES } from '../../entities/media/media.labels'
import PageHero  from '../../shared/layout/PageHero/PageHero'
import MediaGrid from '../../widgets/sections/media/MediaGrid/MediaGrid'
import '../../widgets/sections/media/media.css'

export default function Media() {
  const { t, lang } = useLang()
  const [filter, setFilter] = useState('all')
  const [articles, setArticles] = useState([])
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = t.pages.media
    
    Promise.all([
      mediaApi.list({ sort: 'sort_order' }).catch(() => null),
      pages.get('media').catch(() => null)
    ]).then(([resMedia, resPage]) => {
      setArticles(Array.isArray(resMedia) ? resMedia : resMedia?.items || [])
      if (resPage) setPageData(resPage.content)
    }).finally(() => setLoading(false))
  }, [t])

  if (loading) return <div className="lyt-loading" style={{ height: '100vh' }} />

  const lbl = pageData?.[lang] || pageData?.ru || LABELS[lang] || LABELS.ru
  
  const dynamicItems = articles.map(a => ({
    ...a,
    title: a.title?.[lang] || a.title?.ru || '',
    date: a.date?.[lang] || a.date?.ru || ''
  }))

  const staticItems = STATIC_ARTICLES.filter(s => !dynamicItems.some(d => d.url === s.url))
  const allArticles = [...dynamicItems, ...staticItems]

  const filtered = filter === 'all' ? allArticles : allArticles.filter(a => a.category === filter)

  const stats = [
    { value: allArticles.length, label: lang==='ru'?'Публикаций':lang==='en'?'Publications':'Жарияланым' },
    { value: CATEGORIES.length - 1, label: lang==='ru'?'Категории':lang==='en'?'Categories':'Санат' },
    { value: '3', label: lang==='ru'?'Языка':lang==='en'?'Languages':'Тіл' },
  ]

  return (
    <PageLayout>
      <PageHero label="GBWC" title={lbl.title} desc={lbl.subtitle} stats={stats} />
      <section className="med-section">
        <div className="med-inner">
          <div className="med-filters">
            {CATEGORIES.map(cat => (
              <button key={cat} className={`med-filter-btn${filter===cat?' active':''}`} onClick={() => setFilter(cat)}>
                {lbl[cat]}
              </button>
            ))}
          </div>
          <MediaGrid articles={filtered} lang={lang} readLabel={lbl.read} />
        </div>
      </section>
    </PageLayout>
  )
}
