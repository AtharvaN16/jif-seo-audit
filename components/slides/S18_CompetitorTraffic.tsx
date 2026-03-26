import Slide from '@/components/Slide'

export default function S18_CompetitorTraffic() {
  return (
    <Slide>
      <div className="eyebrow cr">05 · Competitor Analysis</div>
      <h2 className="title">Jif Leads — But Is Losing Momentum</h2>
      <div className="div bgr" />
      <div className="two-col">
        <div>
          <div style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 16 }}>Monthly Organic Traffic</div>
          <div className="bar-row"><div className="bar-lbl">jif.com</div><div className="bar-track"><div className="bar-fill bgr" style={{ width: '100%' }} /></div><div className="bar-val cr">86.8K ↓</div></div>
          <div className="bar-row"><div className="bar-lbl">Skippy</div><div className="bar-track"><div className="bar-fill bgg" style={{ width: '64%' }} /></div><div className="bar-val cg">55.9K ↑</div></div>
          <div className="bar-row"><div className="bar-lbl">ilovepb</div><div className="bar-track"><div className="bar-fill bgg" style={{ width: '32%' }} /></div><div className="bar-val cg">27.8K ↑</div></div>
          <div className="bar-row"><div className="bar-lbl">Justin&apos;s</div><div className="bar-track"><div className="bar-fill bgg" style={{ width: '29%' }} /></div><div className="bar-val cg">25.1K ↑</div></div>
          <div style={{ marginTop: 20, padding: '14px 18px', background: 'var(--lt)', borderRadius: 10, fontSize: 13 }}>
            <strong>Traffic share:</strong><br />
            <span style={{ color: 'var(--gr)' }}>Jif <strong className="cr">44%</strong> · Skippy 29% · ilovepb 14% · Justin&apos;s 13%</span>
          </div>
        </div>
        <div>
          <table>
            <thead><tr><th>Brand</th><th>Auth</th><th>Traffic</th><th>Keywords</th><th>Trend</th></tr></thead>
            <tbody>
              <tr className="hl-b"><td><strong>jif.com</strong></td><td>47</td><td>86.8K</td><td>16.5K</td><td><span className="badge br">↓</span></td></tr>
              <tr><td>Skippy</td><td>42</td><td>55.9K</td><td>11.1K</td><td><span className="badge bg">↑</span></td></tr>
              <tr><td>ilovepb</td><td>38</td><td>27.8K</td><td>10.9K</td><td><span className="badge bg">↑</span></td></tr>
              <tr><td>Justin&apos;s</td><td>40</td><td>25.1K</td><td>4.3K</td><td><span className="badge bg">↑</span></td></tr>
            </tbody>
          </table>
          <div style={{ marginTop: 14, padding: '14px 18px', background: '#ffeaea', borderRadius: 10, fontSize: 13 }}>
            <strong className="cr">Critical signal:</strong> <span style={{ color: 'var(--gr)' }}>Jif&apos;s Semrush rank is <strong>declining</strong> while all 3 competitors are <strong>improving</strong>. Jif leads today but the gap is narrowing.</span>
          </div>
          <div style={{ marginTop: 10, padding: '14px 18px', background: 'var(--lt)', borderRadius: 10, fontSize: 12, color: 'var(--gr)' }}>
            No brand in this category runs paid search. Jif &amp; Justin&apos;s: $0. Skippy: $31/mo. ilovepb: $108/mo. The entire competitive battle is organic.
          </div>
        </div>
      </div>
    </Slide>
  )
}
