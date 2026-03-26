import Slide from '@/components/Slide'

export default function S02_BrandSnapshot() {
  return (
    <Slide>
      <div className="eyebrow cg">01 · Company Overview</div>
      <h2 className="title">Brand Snapshot</h2>
      <div className="div bgg" />
      <div className="two-col">
        <div>
          <table>
            <tbody>
              <tr><td style={{ fontWeight: 700, width: 160 }}>Founded</td><td>1958 · originally &ldquo;Big Top&rdquo; (1946)</td></tr>
              <tr><td style={{ fontWeight: 700 }}>Parent Company</td><td>J.M. Smucker Co. (acquired 2002)</td></tr>
              <tr><td style={{ fontWeight: 700 }}>US Market Share</td><td><strong className="cr" style={{ fontSize: 18 }}>~32%</strong> — #1 brand in America</td></tr>
              <tr><td style={{ fontWeight: 700 }}>Category Size</td><td>~$2.4–2.6B annual retail sales</td></tr>
              <tr><td style={{ fontWeight: 700 }}>Key Tagline</td><td>&ldquo;Choosy Moms Choose Jif&rdquo; (1966–2019)</td></tr>
              <tr><td style={{ fontWeight: 700 }}>Current Tagline</td><td>&ldquo;That Jif&apos;ing Good&rdquo; (2019–)</td></tr>
              <tr><td style={{ fontWeight: 700 }}>Demo Skew</td><td>18–34 age group, 67% female</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-t">Brand Positioning</div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--dk)' }}>Built on a single idea for 60+ years: <strong>quality that discerning consumers can taste</strong>. The &ldquo;Choosy Moms&rdquo; platform helped Jif overtake Skippy for market leadership in 1981.</p>
          </div>
          <div className="card">
            <div className="card-t">5 Target Segments</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
              <span className="badge bg">Families</span>
              <span className="badge bb">Gen Z Snackers</span>
              <span className="badge bg">Health-Conscious</span>
              <span className="badge bgy">Home Bakers</span>
              <span className="badge bgy">Value Seekers</span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
