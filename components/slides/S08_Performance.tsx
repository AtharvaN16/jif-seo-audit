import Slide from '@/components/Slide'
import ImgPlaceholder from '@/components/ui/ImgPlaceholder'

export default function S08_Performance() {
  return (
    <Slide>
      <div className="eyebrow cb">02 · Technical SEO</div>
      <h2 className="title">Page Performance</h2>
      <div className="div bgb" />
      <div className="two-col">
        <div>
          <ImgPlaceholder label="PageSpeed Insights Screenshot — Mobile 55 / Desktop 74" height={130} />
          <div style={{ display: 'flex', gap: 24, marginBottom: 24, marginTop: 16 }}>
            <div className="card" style={{ flex: 1, textAlign: 'center' }}>
              <div className="card-t">Mobile Score</div>
              <div style={{ fontFamily: 'PP', fontWeight: 900, fontSize: 72, color: 'var(--r)', lineHeight: 1 }}>55</div>
              <div style={{ fontSize: 11, color: 'var(--gr)' }}>/100 🟠</div>
            </div>
            <div className="card" style={{ flex: 1, textAlign: 'center' }}>
              <div className="card-t">Desktop Score</div>
              <div style={{ fontFamily: 'PP', fontWeight: 900, fontSize: 72, color: 'var(--r)', lineHeight: 1 }}>74</div>
              <div style={{ fontSize: 11, color: 'var(--gr)' }}>/100 🟠</div>
            </div>
          </div>
          <div className="card" style={{ borderLeft: '4px solid var(--g)' }}>
            <div className="card-t cg">Core Web Vitals — Real Users ✅</div>
            <table>
              <tbody>
                <tr><td>LCP (Largest Content)</td><td><strong className="cg">2.3s ✅</strong></td></tr>
                <tr><td>INP (Interaction)</td><td><strong className="cg">79ms ✅</strong></td></tr>
                <tr><td>CLS (Layout Shift)</td><td><strong className="cg">0.01 ✅</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div className="card-t" style={{ fontWeight: 700, fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gr)', marginBottom: 12 }}>Why Lab Score Is 55</div>
          <div className="finding"><div className="fn cr">1</div><div className="ft"><strong>7,350ms render-blocking delay</strong><p>Scripts and CSS blocking first paint on every page.</p></div></div>
          <div className="finding"><div className="fn cr">2</div><div className="ft"><strong>636 KiB unused JavaScript</strong><p>Loaded on every page but never used.</p></div></div>
          <div className="finding"><div className="fn cr">3</div><div className="ft"><strong>967 KiB of unoptimized images</strong><p>Potential savings from proper compression.</p></div></div>
          <div className="finding"><div className="fn cr">4</div><div className="ft"><strong>Total page weight: 3.8 MB</strong><p>~4x heavier than recommended. Images missing width/height attributes on 196 pages cause layout shift.</p></div></div>
        </div>
      </div>
    </Slide>
  )
}
