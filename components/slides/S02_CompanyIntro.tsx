import Slide from '@/components/Slide'

export default function S02_CompanyIntro() {
  return (
    <Slide>
      <div className="eyebrow cg">01 · Company Overview</div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p className="kicker cgr">About the brand</p>
        <h2 style={{
          fontFamily: "'PP', sans-serif", fontWeight: 900,
          fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1.05,
          letterSpacing: -2, marginBottom: 32, color: 'var(--dk)'
        }}>
          Jif makes <span className="cr">one thing</span>,<br />exceptionally well.
        </h2>
        <div className="three-col" style={{ marginBottom: 24 }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 56, color: 'var(--r)', lineHeight: 1 }}>#1</div>
            <div style={{ fontSize: 12, color: 'var(--gr)', marginTop: 6 }}>US market share since 1981</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 56, color: 'var(--b)', lineHeight: 1 }}>~32%</div>
            <div style={{ fontSize: 12, color: 'var(--gr)', marginTop: 6 }}>of all peanut butter sold</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 56, color: 'var(--g)', lineHeight: 1 }}>14</div>
            <div style={{ fontSize: 12, color: 'var(--gr)', marginTop: 6 }}>products across 4 lines</div>
          </div>
        </div>
        <div style={{ padding: '16px 20px', background: 'var(--lt)', borderRadius: 12, fontSize: 13.5, color: 'var(--gr)' }}>
          One product. One focus. And yet —{' '}
          <strong style={{ color: 'var(--dk)' }}>jif.com has more SEO issues than most brand sites with 10× the product count.</strong>
        </div>
      </div>
    </Slide>
  )
}
