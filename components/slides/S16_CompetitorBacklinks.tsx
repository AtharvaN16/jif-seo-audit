import Slide from '@/components/Slide'

export default function S16_CompetitorBacklinks() {
  return (
    <Slide>
      <div className="eyebrow cb">04 · Off-Page SEO</div>
      <h2 className="title">Jif is the Only Brand Losing Links</h2>
      <div className="div bgb" />
      <div style={{ flex: 1 }}>
        <table style={{ marginBottom: 20 }}>
          <thead>
            <tr><th>Brand</th><th>Authority Score</th><th>Referring Domains</th><th>Backlinks</th><th>Trend</th></tr>
          </thead>
          <tbody>
            <tr className="hl-b"><td><strong>jif.com</strong></td><td><strong>47</strong> ← highest</td><td>3.1K</td><td>16.2K</td><td><span className="badge br">Declining ↓</span></td></tr>
            <tr><td>peanutbutter.com (Skippy)</td><td>42</td><td>2.3K</td><td>17.2K</td><td><span className="badge br">Declining ↓</span></td></tr>
            <tr className="hl-g"><td>justins.com</td><td>40</td><td>3.2K</td><td>28.5K</td><td><span className="badge bg">+5% ↑</span></td></tr>
            <tr className="hl-g"><td>ilovepeanutbutter.com</td><td>38</td><td>3.2K</td><td>24.4K</td><td><span className="badge bg">+7% ↑</span></td></tr>
          </tbody>
        </table>
        <div style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 14 }}>Backlink Count Comparison</div>
        <div className="bar-row"><div className="bar-lbl">jif.com</div><div className="bar-track"><div className="bar-fill bgr" style={{ width: '37%' }} /></div><div className="bar-val cr">16.2K ↓</div></div>
        <div className="bar-row"><div className="bar-lbl">Skippy</div><div className="bar-track"><div className="bar-fill bgr" style={{ width: '40%' }} /></div><div className="bar-val cr">17.2K ↓</div></div>
        <div className="bar-row"><div className="bar-lbl">Justin&apos;s</div><div className="bar-track"><div className="bar-fill bgg" style={{ width: '66%' }} /></div><div className="bar-val cg">28.5K ↑</div></div>
        <div className="bar-row"><div className="bar-lbl">ilovepb</div><div className="bar-track"><div className="bar-fill bgg" style={{ width: '57%' }} /></div><div className="bar-val cg">24.4K ↑</div></div>
      </div>
    </Slide>
  )
}
