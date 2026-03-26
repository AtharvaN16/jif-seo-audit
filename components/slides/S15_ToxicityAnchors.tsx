import Slide from '@/components/Slide'

export default function S15_ToxicityAnchors() {
  return (
    <Slide>
      <div className="eyebrow cb">04 · Off-Page SEO</div>
      <h2 className="title">Toxicity &amp; Anchor Text Profile</h2>
      <div className="div bgb" />
      <div className="two-col">
        <div>
          <div className="card-t" style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 12 }}>Toxic Backlink Examples</div>
          <table>
            <thead><tr><th>Source</th><th>Anchor</th><th>Signal</th></tr></thead>
            <tbody>
              <tr className="hl-r"><td>jykoz.blogspot.com</td><td>&ldquo;jif&rdquo;</td><td>50,167 outbound links</td></tr>
              <tr className="hl-r"><td>kingeroa.blogspot.com</td><td>&ldquo;jif&rdquo;</td><td>Same network</td></tr>
              <tr className="hl-r"><td>seoflox.io</td><td>&ldquo;jif.com soared once...&rdquo;</td><td>Paid link farm</td></tr>
              <tr className="hl-r"><td>20+ *.blogspot.com</td><td>&ldquo;jif.com&rdquo;</td><td>Identical pattern</td></tr>
            </tbody>
          </table>
          <div style={{ marginTop: 16, padding: '14px 18px', background: '#fff5f5', borderRadius: 10, fontSize: 13, color: 'var(--gr)' }}>
            <strong className="cr">Fix:</strong> Submit a Disavow file in Google Search Console listing these spam domains.
          </div>
        </div>
        <div>
          <div className="card-t" style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 12 }}>Top Anchor Texts</div>
          <div className="bar-row"><div className="bar-lbl-l">jif (branded)</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '75%' }} /></div><div className="bar-val">597 dom</div></div>
          <div className="bar-row"><div className="bar-lbl-l">jif.com (URL)</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '55%' }} /></div><div className="bar-val">353 dom</div></div>
          <div className="bar-row"><div className="bar-lbl-l">jif peanut butter</div><div className="bar-track"><div className="bar-fill bgb" style={{ width: '25%' }} /></div><div className="bar-val">122 dom</div></div>
          <div className="bar-row"><div className="bar-lbl-l">(empty / image link)</div><div className="bar-track"><div className="bar-fill bgr" style={{ width: '20%' }} /></div><div className="bar-val cr">96 dom</div></div>
          <div className="bar-row"><div className="bar-lbl-l">&ldquo;here&rdquo; (generic)</div><div className="bar-track"><div className="bar-fill bgr" style={{ width: '10%' }} /></div><div className="bar-val cr">45 dom</div></div>
          <div className="bar-row"><div className="bar-lbl-l">peanut butter</div><div className="bar-track"><div className="bar-fill bgg" style={{ width: '12%' }} /></div><div className="bar-val cg">57 dom</div></div>
          <div style={{ marginTop: 12, fontSize: 12, color: 'var(--gr)' }}>Profile is <strong style={{ color: 'var(--dk)' }}>heavily branded</strong> — descriptive keyword anchors (&ldquo;peanut butter,&rdquo; &ldquo;creamy peanut butter&rdquo;) are rare, reducing non-branded ranking signals.</div>
        </div>
      </div>
    </Slide>
  )
}
