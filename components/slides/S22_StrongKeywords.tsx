import Slide from '@/components/Slide'

export default function S22_StrongKeywords() {
  return (
    <Slide>
      <div className="eyebrow cg">05 · Competitor Analysis</div>
      <h2 className="title">Where Jif Already Dominates</h2>
      <div className="div bgg" />
      <p className="sub">Jif ranks #1 for nutrition &amp; ingredient queries — durable strengths to protect and expand.</p>
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Keyword</th><th>Volume</th><th>Jif Rank</th><th>Next Competitor</th></tr>
          </thead>
          <tbody>
            <tr className="hl-g"><td><strong>ingredients in peanut butter</strong></td><td>320</td><td><strong className="cg">#1</strong></td><td>Justin&apos;s #13</td></tr>
            <tr className="hl-g"><td><strong>peanut butter sugar content</strong></td><td>210</td><td><strong className="cg">#1</strong></td><td>Skippy #4</td></tr>
            <tr className="hl-g"><td><strong>peanut butter ingredients list</strong></td><td>140</td><td><strong className="cg">#1</strong></td><td>Justin&apos;s #5</td></tr>
            <tr className="hl-g"><td><strong>on the go peanut butter</strong></td><td>110</td><td><strong className="cg">#1</strong></td><td>Skippy #12</td></tr>
            <tr className="hl-g"><td><strong>natural peanut butter with honey</strong></td><td>90</td><td><strong className="cg">#1</strong></td><td>Justin&apos;s #4</td></tr>
            <tr><td>nutri peanut butter</td><td>1,600</td><td>#5</td><td>Skippy #74</td></tr>
            <tr><td>peanut butter pouch</td><td>170</td><td>#4</td><td>Skippy #7</td></tr>
            <tr><td>peanut butter added sugar</td><td>40</td><td>#2</td><td>Skippy #7</td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 14, padding: '14px 18px', background: '#e6f9ee', borderRadius: 10, fontSize: 13 }}>
          <strong className="cg">Why Jif leads here:</strong> <span style={{ color: 'var(--gr)' }}>Product pages include detailed nutrition facts panels and ingredient lists — a structural content advantage. Adding <strong style={{ color: 'var(--dk)' }}>Nutrition schema markup</strong> would qualify these pages for rich results and AI overviews.</span>
        </div>
      </div>
    </Slide>
  )
}
