import Slide from '@/components/Slide'

export default function S01_Agenda() {
  return (
    <Slide>
      <div className="eyebrow cb">Overview</div>
      <h2 className="title">What We Cover</h2>
      <div className="div bgb" />
      <div className="two-col">
        <div>
          <div className="ag-item"><span className="ag-n">01</span><span className="ag-t">Company Overview</span><span className="ag-s">Brand · Market · Competitors</span></div>
          <div className="ag-item"><span className="ag-n">02</span><span className="ag-t">Technical SEO</span><span className="ag-s">Sitemap · Crawl · Performance</span></div>
          <div className="ag-item"><span className="ag-n">03</span><span className="ag-t">On-Page SEO</span><span className="ag-s">Titles · Headings · Content</span></div>
          <div className="ag-item"><span className="ag-n">04</span><span className="ag-t">Off-Page SEO</span><span className="ag-s">Backlinks · Authority · Toxicity</span></div>
        </div>
        <div>
          <div className="ag-item"><span className="ag-n">05</span><span className="ag-t">Competitor Analysis</span><span className="ag-s">Traffic · Keywords · Gaps</span></div>
          <div className="ag-item"><span className="ag-n">06</span><span className="ag-t">Keyword Research</span><span className="ag-s">Rankings · Opportunities</span></div>
          <div className="ag-item"><span className="ag-n">07</span><span className="ag-t">Recommendations</span><span className="ag-s">Prioritized Action Plan</span></div>
          <div className="ag-item"><span className="ag-n">08</span><span className="ag-t">Conclusion</span><span className="ag-s">Roadmap · Key Findings</span></div>
        </div>
      </div>
      <div style={{ marginTop: 32, padding: '16px 20px', background: 'var(--lt)', borderRadius: 12, fontSize: 13, color: 'var(--gr)' }}>
        <strong style={{ color: 'var(--dk)' }}>Tools used:</strong>&nbsp; Screaming Frog (321 URLs crawled) · Semrush Backlink Analytics + Keyword Gap · Ahrefs Free · Google PageSpeed Insights · Manual robots.txt + sitemap review
      </div>
    </Slide>
  )
}
