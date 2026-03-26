import Slide from '@/components/Slide'

export default function S05_SiteArchitecture() {
  return (
    <Slide>
      <div className="eyebrow cb">02 · Technical SEO</div>
      <h2 className="title">Site Architecture</h2>
      <div className="div bgb" />
      <div className="stats-row">
        <div className="stat"><div className="stat-n cb">321</div><div className="stat-l">Total URLs Crawled</div></div>
        <div className="stat"><div className="stat-n cg">99.4%</div><div className="stat-l">Indexable Pages</div></div>
        <div className="stat"><div className="stat-n cr">32</div><div className="stat-l">Crawl Budget Waste</div></div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 16 }}>URL Count by Directory</div>
        <div className="bar-row"><div className="bar-lbl">/peanut-butter/</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '74%' }} /></div><div className="bar-val">159</div></div>
        <div className="bar-row"><div className="bar-lbl">/export-recipe-doc</div><div className="bar-track"><div className="bar-fill bgr" style={{ width: '15%' }} /></div><div className="bar-val cr">32 ⚠</div></div>
        <div className="bar-row"><div className="bar-lbl">/recipes/</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '20%' }} /></div><div className="bar-val">42</div></div>
        <div className="bar-row"><div className="bar-lbl">/products/</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '12%' }} /></div><div className="bar-val">25</div></div>
        <div className="bar-row"><div className="bar-lbl">/_upload_bucket/</div><div className="bar-track"><div className="bar-fill bgbd" style={{ width: '15%' }} /></div><div className="bar-val cgr">32</div></div>
        <div className="bar-row"><div className="bar-lbl">/build/</div><div className="bar-track"><div className="bar-fill bgbd" style={{ width: '3%' }} /></div><div className="bar-val cgr">7</div></div>
      </div>
    </Slide>
  )
}
