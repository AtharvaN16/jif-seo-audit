import Slide from '@/components/Slide'

export default function S16_OffPageIntro() {
  return (
    <Slide>
      <div className="eyebrow cb">04 · Off-Page SEO</div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p className="kicker cgr">Authority signal</p>
        <h2 style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 'clamp(36px,5vw,58px)', lineHeight: 1.05, marginBottom: 32, color: 'var(--dk)' }}>
          How popular is Jif?<br />
          <span className="cr">Very.</span>{' '}
          <span style={{ fontSize: '0.55em', color: 'var(--gr)', fontWeight: 700 }}>And quietly slipping.</span>
        </h2>
        <div className="three-col">
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 64, color: 'var(--b)', lineHeight: 1 }}>47</div>
            <div style={{ fontSize: 11, color: 'var(--gr)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 6 }}>Authority Score</div>
            <div style={{ fontSize: 12, color: 'var(--gr)', marginTop: 6 }}>Highest in the category</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 64, color: 'var(--r)', lineHeight: 1 }}>↓</div>
            <div style={{ fontSize: 11, color: 'var(--gr)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 6 }}>Trend</div>
            <div style={{ fontSize: 12, color: 'var(--gr)', marginTop: 6 }}>3.9K → 3.1K referring domains</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'PP'", fontWeight: 900, fontSize: 40, color: 'var(--r)', lineHeight: 1.2 }}>High</div>
            <div style={{ fontSize: 11, color: 'var(--gr)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 6 }}>Toxicity</div>
            <div style={{ fontSize: 12, color: 'var(--gr)', marginTop: 6 }}>20+ spam link farms</div>
          </div>
        </div>
      </div>
    </Slide>
  )
}
