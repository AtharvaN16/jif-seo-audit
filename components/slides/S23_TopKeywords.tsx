import Slide from '@/components/Slide'

export default function S23_TopKeywords() {
  return (
    <Slide>
      <div className="eyebrow cb">06 · Keyword Research</div>
      <h2 className="title">Top Performing Keywords</h2>
      <div className="div bgb" />
      <div className="stats-row">
        <div className="stat"><div className="stat-n cr">16,600</div><div className="stat-l">Organic Keywords (−19%)</div></div>
        <div className="stat"><div className="stat-n cr">86.8K</div><div className="stat-l">Monthly Traffic (−6.8%)</div></div>
        <div className="stat"><div className="stat-n cgr">$0</div><div className="stat-l">Paid Search Spend</div></div>
      </div>
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Keyword</th><th>Volume</th><th>Jif Rank</th><th>KD</th><th>Monthly Traffic</th></tr>
          </thead>
          <tbody>
            <tr className="hl-b"><td><strong>jiffy peanut butter</strong> ← misspelling</td><td>18,100</td><td>#1</td><td>45</td><td>2,389</td></tr>
            <tr><td>jif creamy peanut butter</td><td>2,900</td><td>#1</td><td>35</td><td>2,320</td></tr>
            <tr><td>jif natural peanut butter</td><td>2,900</td><td>#1</td><td>36</td><td>2,320</td></tr>
            <tr><td>jif chocolate peanut butter</td><td>2,400</td><td>#1</td><td>20</td><td>1,920</td></tr>
            <tr><td>jif peanut butter nutrition</td><td>1,900</td><td>#1</td><td>19</td><td>1,520</td></tr>
            <tr><td>jif peanut butter cookies</td><td>1,900</td><td>#1</td><td>25</td><td>1,520</td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 16, padding: '14px 18px', background: '#e6f0ff', borderRadius: 10, fontSize: 13 }}>
          <strong className="cb">Interesting finding:</strong> <span style={{ color: 'var(--gr)' }}>The #1 traffic driver is <strong style={{ color: 'var(--dk)' }}>&ldquo;jiffy peanut butter&rdquo;</strong> (18,100 searches/month) — a misspelling. Consumers misremember the brand as &ldquo;Jiffy&rdquo; and Jif captures that traffic anyway. This is both a brand recognition signal and an SEO win.</span>
        </div>
      </div>
    </Slide>
  )
}
