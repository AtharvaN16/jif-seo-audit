import Slide from '@/components/Slide'

export default function S21_CompetitorIntro() {
  return (
    <Slide>
      <div className="eyebrow cr">05 · Competitor Analysis</div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p className="kicker cgr">The competitive picture</p>
        <h2 style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 'clamp(32px,5vw,54px)', lineHeight: 1.05, marginBottom: 24, color: 'var(--dk)' }}>
          Jif leads on traffic.<br />
          But <span className="cr">every competitor</span><br />
          is gaining ground.
        </h2>
        <p style={{ fontSize: 17, color: 'var(--gr)', maxWidth: 520, lineHeight: 1.55, marginBottom: 36 }}>
          Highest authority score. Most monthly visitors. Most keywords.
          And yet — Jif&apos;s numbers are declining while all three competitors improve.
        </p>
        <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 48, color: 'var(--b)', lineHeight: 1 }}>86.8K</div>
            <div style={{ fontSize: 11, color: 'var(--gr)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>Jif monthly visitors</div>
          </div>
          <div style={{ fontSize: 28, color: 'var(--bd)', fontWeight: 700 }}>vs</div>
          <div>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 48, color: 'var(--r)', lineHeight: 1 }}>−6.8%</div>
            <div style={{ fontSize: 11, color: 'var(--gr)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>Traffic trend YoY</div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <div style={{ fontSize: 12, color: 'var(--gr)', marginBottom: 8 }}>Competitors trending:</div>
            {[{ name: 'Skippy', dir: '↑' }, { name: "Justin's", dir: '↑' }, { name: 'ilovepb', dir: '↑' }].map(c => (
              <div key={c.name} style={{ display: 'flex', gap: 8, marginBottom: 4, fontSize: 14, fontWeight: 600 }}>
                <span className="cg">{c.dir}</span><span style={{ color: 'var(--dk)' }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  )
}
