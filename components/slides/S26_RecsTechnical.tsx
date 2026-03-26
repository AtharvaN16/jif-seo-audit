import Slide from '@/components/Slide'

export default function S26_RecsTechnical() {
  return (
    <Slide>
      <div className="eyebrow cr">07 · Recommendations</div>
      <h2 className="title">Technical Fixes</h2>
      <div className="div bgr" />
      <div className="two-col">
        <div>
          <div className="step"><div className="step-n cr">T1</div><div><div className="step-t">Block export-recipe URLs in robots.txt <span className="badge br">HIGH</span></div><div className="step-d">One line stops Google from crawling 32 useless PDF export pages.</div></div></div>
          <div className="step"><div className="step-n cr">T2</div><div><div className="step-t">Rebuild XML sitemap <span className="badge br">HIGH</span></div><div className="step-d">Include all 321 URLs. Remove the typo URL, the 404 page, and the thank-you confirmation page.</div></div></div>
          <div className="step"><div className="step-n cr">T3</div><div><div className="step-t">Add canonical tags to 38 pages <span className="badge br">HIGH</span></div><div className="step-d">32.76% of pages are missing canonical tags — duplicate content risk.</div></div></div>
          <div className="step"><div className="step-n cr">T4</div><div><div className="step-t">Fix 3 HTTP internal links <span className="badge br">HIGH</span></div><div className="step-d">Internal links to /products/ and /where-to-buy still point to HTTP. Update to HTTPS.</div></div></div>
        </div>
        <div>
          <div className="step"><div className="step-n cgr">T5</div><div><div className="step-t">Fix 5 internal redirect links <span className="badge bgy">Medium</span></div><div className="step-d">Update links pointing to 301-redirect URLs to go directly to the final destination.</div></div></div>
          <div className="step"><div className="step-n cgr">T6</div><div><div className="step-t">Add width/height to 196 images <span className="badge bgy">Medium</span></div><div className="step-d">Missing size attributes cause layout shift (CLS) — a Core Web Vitals metric.</div></div></div>
          <div className="step"><div className="step-n cgr">T7</div><div><div className="step-t">Improve mobile performance <span className="badge bgy">Medium</span></div><div className="step-d">Score 55/100. Lazy-load below-fold images, defer non-critical JS.</div></div></div>
          <div className="step"><div className="step-n cgr">T8</div><div><div className="step-t">Add security response headers <span className="badge bgy">Low</span></div><div className="step-d">Missing on 319/321 pages: CSP, X-Frame-Options, HSTS, Referrer-Policy.</div></div></div>
        </div>
      </div>
    </Slide>
  )
}
