import Slide from '@/components/Slide'

export default function S11_ThinContent() {
  return (
    <Slide>
      <div className="eyebrow cb">03 · On-Page SEO</div>
      <h2 className="title">Thin Content — 7 Priority Pages</h2>
      <div className="div bgb" />
      <p className="sub" style={{ marginBottom: 20 }}>Google needs sufficient text to rank a page. Under 200 words is considered thin content — including the homepage and 4 product category pages.</p>
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Page</th><th>URL</th><th>Word Count</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr className="hl-r"><td><strong>Homepage</strong></td><td>jif.com/</td><td>194 words</td><td><span className="badge br">⚠ Critical</span></td></tr>
            <tr className="hl-r"><td><strong>Where to Buy</strong></td><td>/where-to-buy</td><td>106 words</td><td><span className="badge br">⚠ Critical</span></td></tr>
            <tr className="hl-r"><td><strong>The Spread (Blog Hub)</strong></td><td>/the-spread</td><td>130 words</td><td><span className="badge br">⚠ Critical</span></td></tr>
            <tr><td>Crunchy Spreads</td><td>/products/crunchy</td><td>187 words</td><td><span className="badge bgy">Below 200</span></td></tr>
            <tr><td>Jif Squeeze Spreads</td><td>/products/squeeze</td><td>188 words</td><td><span className="badge bgy">Below 200</span></td></tr>
            <tr><td>Jif To Go</td><td>/products/to-go</td><td>183 words</td><td><span className="badge bgy">Below 200</span></td></tr>
            <tr><td>To Go Crunchy PB</td><td>/products/to-go/to-go-crunchy…</td><td>141 words</td><td><span className="badge br">⚠ Critical</span></td></tr>
          </tbody>
        </table>
      </div>
    </Slide>
  )
}
