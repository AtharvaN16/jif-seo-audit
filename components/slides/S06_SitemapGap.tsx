import Slide from '@/components/Slide'

export default function S06_SitemapGap() {
  return (
    <Slide>
      <div className="eyebrow cr">02 · Technical SEO · HIGH PRIORITY</div>
      <h2 className="title">Google Sees Only 26% of the Site</h2>
      <div className="div bgr" />
      <div className="two-col">
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <svg width="180" height="180" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" fill="none" stroke="#e8e8e8" strokeWidth="12"/>
                <circle cx="50" cy="50" r="38" fill="none" stroke="#e73541" strokeWidth="12"
                  strokeDasharray="62 238.76" strokeLinecap="round" transform="rotate(-90 50 50)"/>
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
                <div style={{ fontFamily: 'PP', fontWeight: 900, fontSize: 32, lineHeight: 1, color: 'var(--r)' }}>26%</div>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gr)' }}>In Sitemap</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, color: 'var(--gr)', marginBottom: 8 }}>Sitemap lists <strong style={{ color: 'var(--dk)' }}>82 URLs</strong> · Screaming Frog found <strong style={{ color: 'var(--dk)' }}>321</strong></div>
              <div style={{ fontSize: 13, color: 'var(--gr)' }}>The entire <strong className="cr">/peanut-butter/</strong> directory — <strong>159 pages</strong> (49.5% of the site) — is completely absent.</div>
            </div>
          </div>
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 12 }}>5 Critical Sitemap Issues</div>
          <div className="finding"><div className="fn cr">1</div><div className="ft"><strong>404 error page is listed</strong><p>Google is being asked to index the page that shows when things break.</p></div></div>
          <div className="finding"><div className="fn cr">2</div><div className="ft"><strong>Typo URL: /to-go-natural-peanut-<span className="cr">buer</span></strong><p>&ldquo;butter&rdquo; misspelled — every visitor lands on a 404.</p></div></div>
          <div className="finding"><div className="fn cr">3</div><div className="ft"><strong>All image URLs are broken placeholders</strong><p>CMS (Pimcore) exports a &ldquo;filetype-not-supported&rdquo; SVG instead of actual product images.</p></div></div>
          <div className="finding"><div className="fn cr">4</div><div className="ft"><strong>Contact form thank-you page listed</strong><p>No SEO value. Should be noindex + removed from sitemap.</p></div></div>
          <div className="finding"><div className="fn cr">5</div><div className="ft"><strong>No sitemap directive in robots.txt</strong><p>Google has to discover the sitemap on its own.</p></div></div>
        </div>
      </div>
    </Slide>
  )
}
