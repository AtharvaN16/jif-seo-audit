import Slide from '@/components/Slide'

export default function S10_H2Headings() {
  return (
    <Slide>
      <div className="eyebrow cr">03 · On-Page SEO · HIGH PRIORITY</div>
      <h2 className="title">83% of Pages Have No H2 Headings</h2>
      <div className="div bgr" />
      <div className="two-col" style={{ alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <svg width="220" height="220" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#e8e8e8" strokeWidth="12"/>
              <circle cx="50" cy="50" r="38" fill="none" stroke="#e73541" strokeWidth="12"
                strokeDasharray="208.9 238.76" strokeLinecap="round" transform="rotate(-90 50 50)"/>
            </svg>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
              <div style={{ fontFamily: 'PP', fontWeight: 900, fontSize: 40, lineHeight: 1, color: 'var(--r)' }}>83%</div>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gr)' }}>Missing H2</div>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'PP', fontWeight: 900, fontSize: 28, color: 'var(--dk)' }}>65 of 78 pages</div>
            <div style={{ fontSize: 13, color: 'var(--gr)' }}>have zero H2 headings</div>
          </div>
        </div>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-t">Why H2s Matter for SEO</div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--dk)' }}>H2 tags break content into sections and signal to Google what <strong>subtopics</strong> a page covers. A recipe page with H2s like &ldquo;Ingredients,&rdquo; &ldquo;Nutritional Benefits,&rdquo; and &ldquo;Variations&rdquo; ranks for more queries than the same page with no headings.</p>
          </div>
          <div className="card" style={{ borderLeft: '4px solid var(--r)' }}>
            <div className="card-t cr">Other Heading Issues</div>
            <table>
              <tbody>
                <tr><td>Multiple H1 on same page</td><td className="cr"><strong>3 pages</strong></td></tr>
                <tr><td>Duplicate H2 tags</td><td><strong>8 pages</strong></td></tr>
                <tr><td>Heading order incorrect</td><td><strong>8 pages</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Slide>
  )
}
