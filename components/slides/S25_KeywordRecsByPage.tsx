import Slide from '@/components/Slide'

export default function S25_KeywordRecsByPage() {
  return (
    <Slide>
      <div className="eyebrow cb">06 · Keyword Research</div>
      <h2 className="title">Keyword Recommendations by Page</h2>
      <div className="div bgb" />
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Page</th><th>Recommended Keyword</th><th>Volume</th><th>KD</th><th>Rationale</th></tr>
          </thead>
          <tbody>
            <tr><td>Homepage</td><td>best peanut butter</td><td>High</td><td>~50</td><td>No commercial intent page exists</td></tr>
            <tr className="hl-g"><td>Reduced Fat Product</td><td><strong>low fat peanut butter</strong></td><td>6,600</td><td><strong className="cg">20</strong></td><td>Currently #2 — easiest #1 in audit</td></tr>
            <tr className="hl-g"><td>No Added Sugar Product</td><td><strong>sugar free peanut butter</strong></td><td>4,400</td><td><strong className="cg">29</strong></td><td>Currently #2 — low difficulty</td></tr>
            <tr><td>Creamy Product Page</td><td>peanut butter nutrition facts</td><td>6,600</td><td>40</td><td>Already #1 — reinforce with schema</td></tr>
            <tr><td>Natural Product Page</td><td>real peanut butter</td><td>390</td><td>11</td><td>Very low KD, aligns with brand</td></tr>
            <tr className="hl-r"><td>PB Cookies Recipe</td><td><strong>peanut butter cookies</strong></td><td>165,000</td><td>55</td><td>Position 12 — highest volume opportunity</td></tr>
            <tr><td>FAQ Page</td><td>is jif peanut butter gluten free</td><td>880</td><td>17</td><td>Already #1 — optimize for AI overview</td></tr>
            <tr><td>Where to Buy</td><td>where to buy peanut butter</td><td>Med</td><td>Low</td><td>Thin page (106 words) — expand content</td></tr>
          </tbody>
        </table>
      </div>
    </Slide>
  )
}
