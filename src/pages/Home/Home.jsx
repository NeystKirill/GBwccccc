import { useEffect, useState } from 'react'
import { useLang }   from '../../shared/hooks/useLang'
import { pages }    from '../../services/api'
import PageLayout    from '../../shared/ui/PageLayout'

import VideoHero       from '../../widgets/HeroSection/VideoHero'
import HomeAbout       from '../../widgets/HomeAbout/HomeAbout'
import HomeQuote       from '../../widgets/HomeQuote/HomeQuote'
import HomeStats       from '../../widgets/HomeStats/HomeStats'
import HomeDirections  from '../../widgets/HomeDirections/HomeDirections'
import HomePlenary     from '../../widgets/HomePlenary/HomePlenary'
import HomeKeyPeople   from '../../widgets/HomeKeyPeople/HomeKeyPeople'
import HomeInitiatives from '../../widgets/HomeInitiatives/HomeInitiatives'
import HomePartners    from '../../widgets/HomePartners/HomePartners'
import HomeCoop        from '../../widgets/HomeCoop/HomeCoop'

import './Home.css'

const Sep = () => (
  <div className="home-section-sep">
    <img src="/img/own/logo.svg" alt="" className="home-sep-logo" aria-hidden="true" />
  </div>
)

// Helper: load a CMS page silently, return content or null
async function loadPage(key) {
  try {
    const res = await pages.get(key)
    return res?.content && Object.keys(res.content).length > 0 ? res.content : null
  } catch {
    return null
  }
}

export default function Home() {
  const { lang } = useLang()
  const [content, setContent] = useState(null)
  const [cmsData, setCmsData] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.body.classList.add('page-immersive')
    
    // Load main home page content + individual widget pages in parallel
    Promise.all([
      loadPage('home'),
      loadPage('home/hero'),
      loadPage('home/about'),
      loadPage('home/quote'),
      loadPage('home/stats'),
      loadPage('home/directions'),
      loadPage('home/plenary'),
      loadPage('home/initiatives'),
      loadPage('home/partners'),
      loadPage('home/coop'),
    ]).then(([home, hero, about, quote, stats, directions, plenary, initiatives, partners, coop]) => {
      setContent(home)
      setCmsData({ hero, about, quote, stats, directions, plenary, initiatives, partners, coop })
    }).finally(() => setLoading(false))

    return () => document.body.classList.remove('page-immersive')
  }, [])

  if (loading) return <div className="lyt-loading" style={{ height: '100vh' }} />

  // Helper: resolve CMS data for a widget — first try dedicated page, then main home content
  const getData = (widgetKey) => {
    const dedicated = cmsData[widgetKey]
    if (dedicated) return dedicated
    // Fallback to main home page content (old format)
    const fromHome = content?.[widgetKey]
    if (fromHome && typeof fromHome === 'object') {
      // If it has lang keys, extract for current lang
      if (fromHome[lang]) return fromHome[lang]
      return fromHome
    }
    return null
  }

  return (
    <main>
      <VideoHero data={getData('hero')} />
      <HomeAbout       lang={lang} data={getData('about')} />
      <Sep />
      <HomeQuote       lang={lang} data={getData('quote')} />
      <HomeStats       lang={lang} data={getData('stats')} />
      <Sep />
      <HomeDirections  lang={lang} data={getData('directions')} />
      <Sep />
      <HomePlenary     lang={lang} data={getData('plenary')} />
      <Sep />
      <HomeKeyPeople   lang={lang} />
      <Sep />
      <HomeInitiatives lang={lang} data={getData('initiatives')} />
      <Sep />
      <HomePartners    lang={lang} data={getData('partners')} />
      <Sep />
      <HomeCoop        lang={lang} data={getData('coop')} />
    </main>
  )
}
