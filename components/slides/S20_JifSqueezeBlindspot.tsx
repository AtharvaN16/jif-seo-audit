import Slide from '@/components/Slide'

export default function S20_JifSqueezeBlindspot() {
  return (
    <Slide>
      <div className="eyebrow cr">05 · Competitor Analysis · BIGGEST GAP</div>
      <h2 className="title">Jif Squeeze Is Invisible in Search</h2>
      <div className="div bgr" />
      <p className="sub" style={{ marginBottom: 20 }}>18 of 31 missing keywords are variations of one intent: <strong>individual-serving peanut butter packets</strong>. Jif sells the Jif Squeeze product but ranks for none of these.</p>
      <div style={{ flex: 1 }}>
        <table>
          <thead>
            <tr><th>Keyword</th><th>Volume</th><th>KD</th><th>Jif Rank</th><th>Justin&apos;s</th><th>Skippy</th><th>ilovepb</th></tr>
          </thead>
          <tbody>
            <tr className="hl-r"><td><strong>peanut butter packets</strong></td><td>1,000</td><td>7</td><td><strong className="cr">Not ranked</strong></td><td className="cg">#4</td><td>#18</td><td>#8</td></tr>
            <tr className="hl-r"><td>individual PB packets</td><td>480</td><td>6</td><td><strong className="cr">Not ranked</strong></td><td>#20</td><td className="cg">#3</td><td>#14</td></tr>
            <tr className="hl-r"><td>single serving PB packets</td><td>110</td><td>4</td><td><strong className="cr">Not ranked</strong></td><td>#26</td><td>#8</td><td className="cg">#2</td></tr>
            <tr className="hl-r"><td>nut butter squeeze packs</td><td>70</td><td>5</td><td><strong className="cr">Not ranked</strong></td><td className="cg">#5</td><td>#6</td><td>#12</td></tr>
            <tr className="hl-r"><td>peanut butter packets bulk</td><td>70</td><td>4</td><td><strong className="cr">Not ranked</strong></td><td>#16</td><td>#14</td><td className="cg">#3</td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 16, padding: '14px 18px', background: '#ffeaea', borderRadius: 10 }}>
          <span style={{ fontSize: 14 }}><strong>&ldquo;peanut butter packets&rdquo;</strong> has 1,000 monthly searches at <strong className="cg">KD 7</strong> (very easy) — all 3 competitors rank for it. <strong className="cr">Jif sells the product but has no optimized page.</strong> This is the single largest gap in the audit.</span>
        </div>
      </div>
    </Slide>
  )
}
