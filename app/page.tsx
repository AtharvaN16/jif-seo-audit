'use client'
import { useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { usePresentation } from '@/hooks/usePresentation'
import ProgressBar from '@/components/nav/ProgressBar'
import NavBar from '@/components/nav/NavBar'

import S00_Title from '@/components/slides/S00_Title'
import S01_Agenda from '@/components/slides/S01_Agenda'
import S02_CompanyIntro from '@/components/slides/S02_CompanyIntro'
import S03_BrandSnapshot from '@/components/slides/S02_BrandSnapshot'
import S04_ProductLineup from '@/components/slides/S03_ProductLineup'
import S05_CompetitiveLandscape from '@/components/slides/S04_CompetitiveLandscape'
import S06_TechSEOIntro from '@/components/slides/S06_TechSEOIntro'
import S07_SiteArchitecture from '@/components/slides/S05_SiteArchitecture'
import S08_SitemapGap from '@/components/slides/S06_SitemapGap'
import S09_CrawlBudget from '@/components/slides/S07_CrawlBudget'
import S10_Performance from '@/components/slides/S08_Performance'
import S11_OnPageIntro from '@/components/slides/S11_OnPageIntro'
import S12_TitleTags from '@/components/slides/S09_TitleTags'
import S13_H2Headings from '@/components/slides/S10_H2Headings'
import S14_ThinContent from '@/components/slides/S11_ThinContent'
import S15_Canonicals from '@/components/slides/S12_Canonicals'
import S16_OffPageIntro from '@/components/slides/S16_OffPageIntro'
import S17_BacklinkProfile from '@/components/slides/S13_BacklinkProfile'
import S18_TopReferringDomains from '@/components/slides/S14_TopReferringDomains'
import S19_ToxicityAnchors from '@/components/slides/S15_ToxicityAnchors'
import S20_CompetitorIntro from '@/components/slides/S21_CompetitorIntro'
import S21_CompetitorBacklinks from '@/components/slides/S16_CompetitorBacklinks'
import S22_LinkGap from '@/components/slides/S17_LinkGap'
import S23_CompetitorTraffic from '@/components/slides/S18_CompetitorTraffic'
import S24_BrandedTraffic from '@/components/slides/S19_BrandedTraffic'
import S25_JifSqueezeBlindspot from '@/components/slides/S20_JifSqueezeBlindspot'
import S26_WeakKeywords from '@/components/slides/S21_WeakKeywords'
import S27_StrongKeywords from '@/components/slides/S22_StrongKeywords'
import S28_TopKeywords from '@/components/slides/S23_TopKeywords'
import S29_QuickWins from '@/components/slides/S24_QuickWins'
import S30_KeywordRecsByPage from '@/components/slides/S25_KeywordRecsByPage'
import S31_PetsMarket from '@/components/slides/S31_PetsMarket'
import S32_RecsTechnical from '@/components/slides/S26_RecsTechnical'
import S33_RecsOnPage from '@/components/slides/S27_RecsOnPage'
import S34_RecsOffPage from '@/components/slides/S28_RecsOffPage'
import S35_Conclusion from '@/components/slides/S29_Conclusion'

const SLIDES = [
  S00_Title,
  S01_Agenda,
  S02_CompanyIntro,
  S03_BrandSnapshot,
  S04_ProductLineup,
  S05_CompetitiveLandscape,
  S06_TechSEOIntro,
  S07_SiteArchitecture,
  S08_SitemapGap,
  S09_CrawlBudget,
  S10_Performance,
  S11_OnPageIntro,
  S12_TitleTags,
  S13_H2Headings,
  S14_ThinContent,
  S15_Canonicals,
  S16_OffPageIntro,
  S17_BacklinkProfile,
  S18_TopReferringDomains,
  S19_ToxicityAnchors,
  S20_CompetitorIntro,
  S21_CompetitorBacklinks,
  S22_LinkGap,
  S23_CompetitorTraffic,
  S24_BrandedTraffic,
  S25_JifSqueezeBlindspot,
  S26_WeakKeywords,
  S27_StrongKeywords,
  S28_TopKeywords,
  S29_QuickWins,
  S30_KeywordRecsByPage,
  S31_PetsMarket,
  S32_RecsTechnical,
  S33_RecsOnPage,
  S34_RecsOffPage,
  S35_Conclusion,
]

export default function Home() {
  const { current, total, next, prev } = usePresentation(SLIDES.length)
  const touchStartX = useRef(0)
  const CurrentSlide = SLIDES[current]

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = touchStartX.current - e.changedTouches[0].clientX
    if (dx > 50) next()
    if (dx < -50) prev()
  }

  return (
    <>
      <ProgressBar current={current} total={total} />
      <div id="deck" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <AnimatePresence mode="wait">
          <CurrentSlide key={current} />
        </AnimatePresence>
      </div>
      <NavBar current={current} total={total} onPrev={prev} onNext={next} />
    </>
  )
}
