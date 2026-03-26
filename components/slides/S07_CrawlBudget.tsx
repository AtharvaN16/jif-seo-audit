import Slide from '@/components/Slide'

export default function S07_CrawlBudget() {
  return (
    <Slide>
      <div className="eyebrow cr">02 · Technical SEO</div>
      <h2 className="title">Crawl Budget Is Being Wasted</h2>
      <div className="div bgr" />
      <div className="two-col">
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-t cr">The Problem — 32 Useless URLs</div>
            <div style={{ fontFamily: 'monospace', fontSize: 12, background: '#fff', border: '1px solid var(--bd)', padding: 12, borderRadius: 8, marginBottom: 12, color: 'var(--gr)' }}>
              /export-recipe-document?id=3471<br />
              /export-recipe-document?id=3472<br />
              /export-recipe-document?id=3473<br />
              <span style={{ color: 'var(--bd)' }}>... (32 total, IDs 3458–3495)</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--gr)', lineHeight: 1.5 }}>System-generated PDF export pages for recipes. No SEO value. Google wastes crawl time on these instead of real content pages.</p>
          </div>
          <div className="card" style={{ border: '2px solid var(--g)' }}>
            <div className="card-t cg">The Fix — One Line</div>
            <div style={{ fontFamily: 'monospace', fontSize: 13, background: '#fff', border: '1px solid var(--bd)', padding: 12, borderRadius: 8 }}>
              User-agent: *<br />
              <strong style={{ color: 'var(--g)' }}>Disallow: /export-recipe-document</strong>
            </div>
          </div>
        </div>
        <div>
          <div className="card-t" style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 12 }}>Current robots.txt</div>
          <div style={{ fontFamily: 'monospace', fontSize: 14, background: 'var(--lt)', padding: 20, borderRadius: 12, marginBottom: 20, color: 'var(--gr)' }}>
            User-agent: *<br />
            Disallow:<br /><br />
            <span style={{ color: 'var(--bd)', fontSize: 12 }}># Nothing is blocked.<br /># 32 junk URLs are fully crawlable.</span>
          </div>
          <div style={{ padding: 16, background: '#ffeaea', borderRadius: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--r)', marginBottom: 4 }}>Also missing from sitemap:</div>
            <div style={{ fontSize: 13, color: 'var(--gr)' }}>No <code>Sitemap:</code> directive — Google must discover jif.com/sitemap.xml on its own rather than being told where it is.</div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
