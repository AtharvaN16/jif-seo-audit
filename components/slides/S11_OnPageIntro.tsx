import Slide from '@/components/Slide'

export default function S11_OnPageIntro() {
  return (
    <Slide className="slide-red">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p className="kicker" style={{ color: 'rgba(255,255,255,.55)' }}>03 · On-Page SEO</p>
        <h2 className="intro-headline" style={{ color: '#fff', marginBottom: 20 }}>
          <em>83%</em> of pages<br />are half-optimized.
        </h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,.7)', maxWidth: 520, lineHeight: 1.55, marginBottom: 40 }}>
          Titles are too short. H2 headings are missing on most pages.
          The homepage has fewer words than this slide. Jif&apos;s content is good — it just isn&apos;t structured for search.
        </p>
        <div style={{ display: 'flex', gap: 48 }}>
          {[
            { n: '83%', l: 'Pages missing H2s' },
            { n: '51%', l: 'Titles under 30 chars' },
            { n: '194', l: 'Homepage word count' },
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
