import Slide from '@/components/Slide'

export default function S06_TechSEOIntro() {
  return (
    <Slide className="slide-red">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p className="kicker" style={{ color: 'rgba(255,255,255,.55)' }}>02 · Technical SEO</p>
        <h2 className="intro-headline" style={{ color: '#fff', marginBottom: 20 }}>
          Google can&apos;t find<br /><em>half</em> the site.
        </h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,.7)', maxWidth: 480, lineHeight: 1.55, marginBottom: 40 }}>
          The sitemap covers only 26% of pages. 32 URLs waste crawl budget on PDF exports.
          Mobile performance scores 55/100. These aren&apos;t edge cases — they&apos;re the foundation.
        </p>
        <div style={{ display: 'flex', gap: 48 }}>
          {[
            { n: '26%', l: 'Sitemap coverage' },
            { n: '32', l: 'Wasted crawl URLs' },
            { n: '55', l: 'Mobile score /100' },
          ].map(({ n, l }) => (
            <div key={l}>
              <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 52, color: '#fff', lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}
