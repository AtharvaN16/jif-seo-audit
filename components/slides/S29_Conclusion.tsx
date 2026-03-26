import Slide from '@/components/Slide'

export default function S29_Conclusion() {
  return (
    <Slide>
      <div className="eyebrow cr">08 · Conclusion</div>
      <h2 className="title">Key Findings &amp; Roadmap</h2>
      <div className="div bgr" />
      <div className="two-col">
        <div>
          <table style={{ marginBottom: 16 }}>
            <thead>
              <tr><th>Section</th><th>Status</th><th>Top Finding</th></tr>
            </thead>
            <tbody>
              <tr><td>Technical SEO</td><td><span className="badge bgy">⚠ Issues</span></td><td>Sitemap covers only 26% of site</td></tr>
              <tr><td>On-Page SEO</td><td><span className="badge bgy">⚠ Issues</span></td><td>83% of pages missing H2 headings</td></tr>
              <tr><td>Off-Page SEO</td><td><span className="badge bgy">⚠ Issues</span></td><td>Backlinks declining; toxicity High</td></tr>
              <tr className="hl-g"><td>Competitor</td><td><span className="badge bg">✅ Leader</span></td><td>Highest authority (47), most traffic</td></tr>
              <tr><td>Keyword Research</td><td><span className="badge bgy">⚠ Gaps</span></td><td>Jif Squeeze invisible in search</td></tr>
            </tbody>
          </table>
          <div style={{ padding: '14px 18px', background: 'var(--lt)', borderRadius: 10, fontSize: 13, lineHeight: 1.6, color: 'var(--gr)' }}>
            <strong style={{ color: 'var(--dk)' }}>Overall:</strong> Jif is the SEO leader — but is coasting on existing authority rather than actively maintaining it. None of these problems are catastrophic. Several of the highest-value fixes require minimal effort.
          </div>
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 12 }}>5-Step Prioritized Roadmap</div>
          <div className="step"><div className="step-n cr">1</div><div><div className="step-t">Fix crawl foundation</div><div className="step-d">robots.txt · sitemap · canonicals · HTTP links — developer, &lt;1 week</div></div></div>
          <div className="step"><div className="step-n cr">2</div><div><div className="step-t">Fix on-page structure</div><div className="step-d">40+ titles · 65 H2s · thin content · title≠H1 — content team, 2–4 weeks</div></div></div>
          <div className="step"><div className="step-n cr">3</div><div><div className="step-t">Capture the packet keyword gap</div><div className="step-d">Create Jif Squeeze landing page — &ldquo;PB packets&rdquo; 1K vol, KD 7 — 1–2 weeks</div></div></div>
          <div className="step"><div className="step-n cg">4</div><div><div className="step-t">Push near-#1 rankings over the line</div><div className="step-d">Low fat PB · Sugar free PB · PB cookies — on-page optimization, ongoing</div></div></div>
          <div className="step"><div className="step-n cb">5</div><div><div className="step-t">Build backlink momentum</div><div className="step-d">Disavow spam · National Peanut Board outreach · content-led link strategy — 1–3 months</div></div></div>
        </div>
      </div>
    </Slide>
  )
}
