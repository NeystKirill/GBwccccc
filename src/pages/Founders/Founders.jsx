import { useEffect, useState } from 'react'
import PageLayout    from '../../shared/ui/PageLayout'
import { useLang }   from '../../shared/hooks/useLang'
import api           from '../../services/api'
import PageHero      from '../../shared/layout/PageHero/PageHero'
import FoundersList  from '../../widgets/sections/founders/FoundersList/FoundersList'
import '../../widgets/sections/founders/founders.css'

const HERO_DEFAULT = {
  ru: {
    label: 'GBWC',
    title: 'Руководство',
    desc:  'Совет возглавляют специалисты с обширным опытом в международных финансах, государственном управлении и развитии бизнеса.',
  },
  en: {
    label: 'GBWC',
    title: 'Leadership',
    desc:  'The Council is led by professionals with extensive experience in international finance, public administration and business development.',
  },
  kk: {
    label: 'GBWC',
    title: 'Басшылық',
    desc:  'Кеңесті халықаралық қаржы, мемлекеттік басқару саласындағы тәжірибелі мамандар басқарады.',
  },
}

export default function Founders() {
  const { t, lang } = useLang()
  const [leaders, setLeaders] = useState([])
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = t.pages.founders
    
    Promise.all([
      api.leaders.list({ published: 'true', category: 'founder' }).catch(() => null),
      api.pages.get('founders').catch(() => null)
    ]).then(([resLeaders, resPage]) => {
      setLeaders(Array.isArray(resLeaders) ? resLeaders : resLeaders?.items || [])
      if (resPage) setPageData(resPage.content)
    }).finally(() => setLoading(false))
  }, [t])

  if (loading) return <div className="lyt-loading" style={{ height: '100vh' }} />

  const h = pageData?.[lang] || pageData?.ru || HERO_DEFAULT[lang] || HERO_DEFAULT.ru

  const stats = (pageData?.stats || []).length > 0
    ? pageData.stats.map(s => ({ value: s.value, label: s.label[lang] || s.label.ru || s.label }))
    : [
        { value: leaders.length || 0, label: lang === 'en' ? 'Council members' : lang === 'kk' ? 'Кеңес мүшелері' : 'Членов совета' },
        { value: '3', label: lang === 'en' ? 'Plenary sessions' : lang === 'kk' ? 'Пленарлық отырыс' : 'Пленарных заседания' },
        { value: '13+', label: lang === 'en' ? 'Participating countries' : lang === 'kk' ? 'Қатысушы ел' : 'Стран-участников' },
      ]

  return (
    <PageLayout>
      <PageHero label={h.label} title={h.title} desc={h.desc} stats={stats} image={pageData?.image} />
      <FoundersList leaders={leaders} lang={lang} />
    </PageLayout>
  )
}
