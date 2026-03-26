import Slide from '@/components/Slide'

export default function S04_CompetitiveLandscape() {
  return (
    <Slide>
      <div className="eyebrow cg">01 · Company Overview</div>
      <h2 className="title">Competitive Landscape</h2>
      <div className="div bgg" />
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Brand</th><th>Owner</th><th>Market Share</th><th>Positioning</th></tr>
          </thead>
          <tbody>
            <tr className="hl-g"><td><strong>Jif</strong></td><td>J.M. Smucker Co.</td><td><strong className="cg">#1 · ~32%</strong></td><td>Quality / taste authority · &ldquo;Choosy&rdquo; consumers</td></tr>
            <tr><td>Skippy (peanutbutter.com)</td><td>Hormel Foods</td><td>#2 · ~19%</td><td>Fun &amp; accessible · &ldquo;Where There&apos;s a Jar, There&apos;s Joy&rdquo;</td></tr>
            <tr><td>Peter Pan</td><td>Post Consumer Brands</td><td>#3 · ~13%</td><td>Value-focused · legacy mainstream brand</td></tr>
            <tr><td>Justin&apos;s (justins.com)</td><td><strong className="cr">Hormel Foods</strong></td><td>#4 · ~6%</td><td>Premium · natural · organic · health-conscious</td></tr>
            <tr><td>ilovepeanutbutter.com</td><td>Independent</td><td>Niche</td><td>Artisan · flavor variety · peanut butter enthusiasts</td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 20, padding: '16px 20px', background: '#fff5f5', borderRadius: 12, borderLeft: '4px solid var(--r)' }}>
          <strong style={{ fontSize: 13 }}>Key dynamic:</strong>
          <span style={{ fontSize: 13, color: 'var(--gr)' }}> Both Skippy and Justin&apos;s are owned by <strong style={{ color: 'var(--dk)' }}>Hormel Foods</strong> — Jif&apos;s two most relevant competitors (mass-market and premium) are controlled by the same parent company.</span>
        </div>
      </div>
    </Slide>
  )
}
